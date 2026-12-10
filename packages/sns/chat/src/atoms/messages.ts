import { atom } from 'jotai';
import { v4 as uuidv4 } from 'uuid';
import { CHAT_API_ENDPOINT } from '@utils/api';
import { sanitize } from '@utils/sanitizer';
import { MessageType } from '../types/message';
import { UpdateMessageParams, UpdateMessageChunkParams } from '../types/atoms';
import { RoleType } from '../types/message';
import { conversationIdAtom } from './conversation';
import { inputElementAtom } from './input';
import { isPanelOpenAtom } from './layout';

import i18n from '../i18n/config';
export const messagesAtom = atom<MessageType[]>([]);
export const currentUserMessageAtom = atom<string>('');
export const isMessageLoadingAtom = atom<boolean>(false);

export const addMessageAtom = atom(
	null,
	(get, set, newMessage: MessageType) => {
		const currentMessages = get(messagesAtom);
		set(messagesAtom, [...currentMessages, newMessage]);
	},
);

export const updateMessageAtom = atom(
	null,
	(get, set, params: UpdateMessageParams) => {
		const { messageId, content, isLoading, error } = params;
		const messages = get(messagesAtom);
		const messageIndex = messages.findIndex((msg) => msg.id === messageId);

		if (messageIndex === -1) {
			console.error(`Message with id ${messageId} not found`);
			return;
		}

		const updatedMessages = [...messages];
		updatedMessages[messageIndex] = {
			...updatedMessages[messageIndex],
			content: content ?? updatedMessages[messageIndex].content,
			isLoading: isLoading ?? updatedMessages[messageIndex].isLoading,
			error: error ?? updatedMessages[messageIndex].error,
		};
		set(messagesAtom, updatedMessages);
	},
);

export const updateMessageChunkAtom = atom(
	null,
	(get, set, params: UpdateMessageChunkParams) => {
		const { messageId, content, isLoading = true, error = false } = params;
		const messages = get(messagesAtom);
		const messageIndex = messages.findIndex((msg) => msg.id === messageId);

		if (messageIndex === -1) {
			console.error(`Message with id ${messageId} not found`);
			return;
		}

		const updatedMessages = [...messages];
		updatedMessages[messageIndex] = {
			...updatedMessages[messageIndex],
			content: updatedMessages[messageIndex].content + content,
			isLoading: isLoading ?? updatedMessages[messageIndex].isLoading,
			error: error ?? updatedMessages[messageIndex].error,
		};
		set(messagesAtom, updatedMessages);
	},
);

const createMessage = (
	role: RoleType,
	content: string,
	isLoading: boolean = false,
	error: boolean = false,
): MessageType => ({
	id: uuidv4(),
	content,
	role,
	date: new Date().toISOString(),
	isLoading,
	error,
});

// Porta il focus sul fumetto di un messaggio (section tabIndex=0 con data-message-id), che vive
// nello stesso shadow root del campo di testo. Riprova qualche frame: il fumetto può non essere ancora nel DOM.
const focusMessage = (anchor: HTMLElement | null, messageId: string, attempts = 10) => {
	const root = anchor?.getRootNode() as ShadowRoot | Document | undefined;
	const el = root?.querySelector<HTMLElement>(`[data-message-id="${messageId}"]`);
	if (el) {
		el.focus();
		return;
	}
	if (attempts > 0) {
		requestAnimationFrame(() => focusMessage(anchor, messageId, attempts - 1));
	}
};

type FetchMessageArgs = string | { message: string; focusResponse?: boolean };

export const fetchMessageAtom = atom(
	null,
	async (get, set, args: FetchMessageArgs = '') => {
		const { message, focusResponse = false } = typeof args === 'string' ? { message: args } : args;
		const isPanelOpen = get(isPanelOpenAtom);
		const inputElement = get(inputElementAtom);
		const userMessage = message || get(currentUserMessageAtom);
		const newUserMessage = createMessage('user', sanitize(userMessage));
		if (!userMessage.trim()) {
			console.error('Empty message provided');
			return;
		}
		const newAssistantMessage = createMessage('assistant', '', true);
		try {
			set(isMessageLoadingAtom, true);
			set(currentUserMessageAtom, '');
			set(addMessageAtom, newUserMessage);
			set(addMessageAtom, newAssistantMessage);
			// Domanda preimpostata: il bottone cliccato sparisce, quindi il focus va sulla domanda appena
			// inviata invece di perdersi sul body; a risposta completa passa alla risposta (vedi finally).
			if (focusResponse) focusMessage(inputElement, newUserMessage.id);

			const response = await fetch(CHAT_API_ENDPOINT, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					messages: get(messagesAtom)
						.filter((msg) => !msg.error && msg.content.length > 0)
						.map((msg) => ({
							role: msg.role,
							content: msg.content,
						})),
					conversationId: get(conversationIdAtom),
				}),
				signal: AbortSignal.timeout(30000),
			});

			if (!response.ok || !response.body) {
				throw new Error('Network response was not ok');
			}

			const reader = response.body.getReader();
			while (true) {
				const { done, value } = await reader.read();
				if (done) break;

				const content = new TextDecoder().decode(value);
				const currentChunk = content.replace(/\[CHUNK\](?: -> )?/g, '');

				if (currentChunk.includes('[ERROR]')) {
					set(updateMessageAtom, {
						messageId: newAssistantMessage.id,
						content: i18n.t('message.error'),
						error: true,
					});
					break;
				}

				if (currentChunk.includes('[DONE]')) {
					set(updateMessageChunkAtom, {
						messageId: newAssistantMessage.id,
						content: currentChunk.replace('[DONE]', ''),
						isLoading: false,
						error: false,
					});
					break;
				}

				if (currentChunk) {
					set(updateMessageChunkAtom, {
						messageId: newAssistantMessage.id,
						content: currentChunk,
					});
				}
			}
		} catch (error) {
			console.error('Error in fetchMessageAtom:', error);
			set(updateMessageAtom, {
				messageId: newAssistantMessage.id,
				content: i18n.t('message.error'),
				error: true,
			});
		} finally {
			set(updateMessageAtom, {
				messageId: newAssistantMessage.id,
				isLoading: false,
			});
			set(isMessageLoadingAtom, false);
			if (focusResponse) {
				setTimeout(() => focusMessage(inputElement, newAssistantMessage.id), 100);
			} else if (inputElement && !isPanelOpen) {
				setTimeout(() => {
					inputElement.focus();
				}, 100);
			}
		}
	},
);

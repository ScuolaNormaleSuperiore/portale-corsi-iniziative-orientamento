import clsx from 'clsx';
import React from 'react';
import Markdown from 'react-markdown';
import { MessageType } from '../types/message';
import Exclamation from './icons/Exclamation';
import MessageLoader from './MessageLoader';
import Avatar from './Avatar';
import BubbleQuestions from './BubbleQuestions';
import { sanitizeFormattedMessage } from '@utils/sanitizer';
import { useTranslation } from 'react-i18next';

const Message = ({ message }: { message: MessageType }) => {
  const { role, error, content, isLoading, isFirstMessage = false } = message;
  const plainMessageContent = sanitizeFormattedMessage(content) || '';
  const { t } = useTranslation();
  const isUserMessage = role === 'user';
  const isAssistantLoading = role === 'assistant' && isLoading;

  return (
    <section
      className={clsx(
        'm-1 md:mt-2 md:ml-2 md:mb-2 lg:ml-4 lg:mb-4 lg:mt-4 p-1 md:p-2 flex gap-3 md:gap-4 items-center w-full',
      )}
      tabIndex={0}
      aria-labelledby={`message-${role}-${message.id}`}
    >
      <span id={`message-${role}-${message.id}`} className="sr-only">
        {`${isUserMessage ? t('chat.user.sr') : t('chat.assistant.sr')} ${new Date(message.date).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}: ${plainMessageContent.slice(0, 150)}${plainMessageContent.length > 150 ? '...' : ''}`}
      </span>
      {!error && <Avatar role={role} />}
      {error && (
        <div className="w-11 h-11 min-w-11 min-h-11 flex items-center justify-center">
          <Exclamation />
        </div>
      )}
      <div className="flex flex-col w-full overflow-hidden">
        <div
          className={clsx('message-content rounded-md p-2', {
            'bg-primary text-white': isUserMessage,
            'bg-[#f4fafb] border-l-[#b8d9e2] border-l-4 border-[#d9e5e8] border-t border-r border-b': !isUserMessage,
          })}
        >
          <Markdown
            components={{
              p: ({ children }) => (
                <p
                  className={clsx('p-2', {
                    'text-red-700': error,
                  })}
                >
                  {children}
                </p>
              ),
              a: ({ children, href }) => (
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline font-bold">
                  {children}
                </a>
              ),
            }}
          >
            {content}
          </Markdown>
        </div>
        {isFirstMessage && <BubbleQuestions />}
        {isAssistantLoading && <MessageLoader />}
      </div>
    </section>
  );
};

export default React.memo(Message);

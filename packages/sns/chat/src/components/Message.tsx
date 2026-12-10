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
  const isWaitingFirstToken = isAssistantLoading && !content && !error;

  return (
    <section
      className={clsx(
        'mb-[16px] md:mb-[24px] flex flex-col w-full',
      )}
      tabIndex={0}
      data-message-id={message.id}
      aria-labelledby={`message-${role}-${message.id}`}
    >
      <span id={`message-${role}-${message.id}`} className="sr-only">
        {`${isUserMessage ? t('chat.user.sr') : t('chat.assistant.sr')} ${new Date(message.date).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}: ${plainMessageContent.slice(0, 150)}${plainMessageContent.length > 150 ? '...' : ''}`}
      </span>
      <div className="flex gap-[8px] md:gap-[12px] items-start w-full">
      {!error && <Avatar role={role} />}
      {error && (
        <div className="w-8 h-8 min-w-8 min-h-8 md:w-10 md:h-10 md:min-w-10 md:min-h-10 flex items-center justify-center">
          <Exclamation />
        </div>
      )}
      <div className="flex flex-col w-full overflow-hidden">
        <div
          className={clsx('message-content rounded px-[12px] py-[12px] md:px-[20px] md:py-[16px]', {
            'self-start': isWaitingFirstToken,
            'bg-primary text-white': isUserMessage,
            'bg-[#f4fafb] border border-[#d9e5e8] border-l-[3px] border-l-[#b8d9e2]': !isUserMessage,
          })}
        >
          {isWaitingFirstToken ? (
            <MessageLoader />
          ) : (
          <Markdown
            components={{
              p: ({ children }) => (
                <p
                  className={clsx({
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
          )}
        </div>
        {isAssistantLoading && !isWaitingFirstToken && <MessageLoader />}
      </div>
      </div>
      {isFirstMessage && (
        <div className="mt-[24px] md:mt-[28px] empty:hidden">
          <BubbleQuestions />
        </div>
      )}
    </section>
  );
};

export default React.memo(Message);

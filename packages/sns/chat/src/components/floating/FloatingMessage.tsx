import clsx from 'clsx';
import React from 'react';
import Markdown from 'react-markdown';
import { MessageType } from '../../types/message';
import Exclamation from '../icons/Exclamation';
import MessageLoader from '../MessageLoader';
import BubbleQuestions from '../BubbleQuestions';
import { sanitizeFormattedMessage } from '@utils/sanitizer';
import { useTranslation } from 'react-i18next';

const FloatingMessage = ({ message }: { message: MessageType }) => {
  const { role, error, content, isLoading, isFirstMessage = false } = message;
  const plainMessageContent = sanitizeFormattedMessage(content) || '';
  const { t } = useTranslation();
  const isUserMessage = role === 'user';
  const isAssistantLoading = role === 'assistant' && isLoading;

  return (
    <section
      className={clsx('mb-2 flex gap-3 md:gap-4 items-center w-full', {
        // 'ps-12': isUserMessage,
        // 'ps-3 pe-9': !isUserMessage,
      })}
      tabIndex={0}
      aria-labelledby={`message-${role}-${message.id}`}
    >
      <span id={`message-${role}-${message.id}`} className="sr-only">
        {`${isUserMessage ? t('chat.user.sr') : t('chat.assistant.sr')} ${new Date(message.date).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}: ${plainMessageContent.slice(0, 150)}${plainMessageContent.length > 150 ? '...' : ''}`}
      </span>
      <div className={clsx('flex flex-col w-full overflow-hidden')}>
        <div
          className={clsx('message-content flex items-center px-2 py-1.5 text-xs rounded-md ', {
            'ms-12 bg-primary text-white': isUserMessage,
            'ms-3 me-9 bg-white border-l-[#b8d9e2] border-l-4 border-[#d9e5e8] border-t border-r border-b':
              !isUserMessage,
          })}
        >
          {error && (
            <div className="w-10 mx-2">
              <Exclamation />
            </div>
          )}
          <Markdown
            components={{
              p: ({ children }) => (
                <p
                  className={clsx('p-2 text-[16px] leading-6', {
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

export default React.memo(FloatingMessage);

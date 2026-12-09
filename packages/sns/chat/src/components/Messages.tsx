import React, { useEffect } from 'react';
import { useAtomValue } from 'jotai';
import { MessageType } from '../types/message';
import { motion, AnimatePresence } from 'framer-motion';
import { messagesAtom } from '@atoms/messages';
import Message from './Message';
import { useScrollToBottom } from '@hooks/useScrollToBottom';
import { rootAttributesAtom } from '@atoms/rootAttributes';
import FloatingMessage from './floating/FloatingMessage';
import clsx from 'clsx';

const Messages = ({ visibleHeight }: { visibleHeight: number | null }) => {
  const messages = useAtomValue(messagesAtom);
  const { elementRef, scrollToBottom } = useScrollToBottom<HTMLDivElement>();
  const rootAttributes = useAtomValue(rootAttributesAtom);
  const isFloating = !!rootAttributes?.isFloating;

  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages, scrollToBottom]);

  if (messages.length === 0) {
    return null;
  }

  return (
    <div
      className={clsx(
        'flex flex-col gap-2 lg:gap-4 w-full overflow-y-auto overflow-x-hidden messages-container',
        {
          'pr-2 md:pr-0 flex-1 min-h-0': !isFloating,
          'pr-0 md:pr-0 pt-3 pb-24': isFloating,
        },
      )}
      id="messages-container"
      ref={elementRef}
      style={{ height: visibleHeight ? `${visibleHeight}px` : 'auto' }}
    >
      <AnimatePresence initial={false}>
        {messages.map(
          (message: MessageType) =>
            (message?.content?.length > 0 || message.isLoading) && (
              <motion.div
                key={message.id}
                initial={message.role === 'user' ? { opacity: 0, x: -100 } : { opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.3 },
                }}
              >
                {!isFloating && <Message message={message} />}
                {isFloating && <FloatingMessage message={message} />}
              </motion.div>
            ),
        )}
      </AnimatePresence>
    </div>
  );
};

export default React.memo(Messages);

import React, { useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSetAtom, useAtomValue, useAtom } from 'jotai';
import { currentUserMessageAtom, fetchMessageAtom, isMessageLoadingAtom } from '@atoms/messages';
import { isPanelOpenAtom } from '@atoms/layout';
import { useIsMounted } from 'usehooks-ts';
import { delay } from '@utils/stuff';
import { activeElementPreventFocusAtom } from '@atoms/activeElement';
import { inputElementAtom } from '@atoms/input';
import { rootAttributesAtom } from '@atoms/rootAttributes';
import clsx from 'clsx';

const Input: React.FC = () => {
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const setCurrentUserMessage = useSetAtom(currentUserMessageAtom);
  const currentUserMessage = useAtomValue(currentUserMessageAtom);
  const setFetchMessage = useSetAtom(fetchMessageAtom);
  const isMessageLoading = useAtomValue(isMessageLoadingAtom);
  const rootAttributes = useAtomValue(rootAttributesAtom);
  const isMounted = useIsMounted();
  const { t } = useTranslation();
  const isPanelOpen = useAtomValue(isPanelOpenAtom);
  const activeElementPreventFocus = useAtomValue(activeElementPreventFocusAtom);
  const handleSetCurrentMessage = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCurrentUserMessage(e.target.value);
  };
  const [_, setInputElement] = useAtom(inputElementAtom);
  const isFloating = !!rootAttributes?.isFloating;

  const handleSendMessage = () => {
    if (currentUserMessage?.trim()) {
      setFetchMessage();
    }
  };

  const autoResize = () => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = '40px';
      textAreaRef.current.style.height = textAreaRef.current.scrollHeight + 'px';
      if (textAreaRef.current.scrollHeight > 40) {
        textAreaRef.current.style.overflowY = 'auto';
      } else {
        textAreaRef.current.style.overflowY = 'hidden';
      }
    }
  };

  useEffect(() => {
    autoResize();
  }, [currentUserMessage]);

  useEffect(() => {
    setInputElement(textAreaRef.current);
    void delay(1600).then(() => {
      if (isMounted() && !isPanelOpen && !activeElementPreventFocus) focusInput();
    });
  }, []);

  const focusInput = () => {
    if (textAreaRef.current) {
      textAreaRef.current.focus();
    }
  };

  return (
    <>
      <label className="sr-only" htmlFor="chat-input">
        {t('chat.input.sr')}
      </label>
      <textarea
        id="chat-input"
        ref={textAreaRef}
        className={clsx('w-full resize-none overflow-x-hidden caret-primary max-h-40 border', {
          'p-[16px] min-h-14 h-14 text-base leading-6 border-[#647b85] rounded': !isFloating,
          'p-2 min-h-10 border-gray': isFloating,
        })}
        value={currentUserMessage}
        onChange={handleSetCurrentMessage}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
          }
        }}
        inputMode="text"
        placeholder={t('chat.input.placeholder')}
        disabled={isMessageLoading}
        autoFocus
        spellCheck={false}
      />
    </>
  );
};

export default React.memo(Input);

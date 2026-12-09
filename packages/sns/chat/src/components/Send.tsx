import React from 'react';
import { useTranslation } from 'react-i18next';
import { isMessageLoadingAtom, currentUserMessageAtom, fetchMessageAtom } from '@atoms/messages';
import { useAtom, useSetAtom } from 'jotai';

const Send: React.FC = () => {
  const { t } = useTranslation();
  const [currentUserMessage] = useAtom(currentUserMessageAtom);
  const setFetchMessage = useSetAtom(fetchMessageAtom);
  const [isMessageLoading] = useAtom(isMessageLoadingAtom);

  const handleSendMessage = () => {
    if (currentUserMessage?.trim()) {
      setFetchMessage();
    }
  };

  return (
    <button
      onClick={handleSendMessage}
      disabled={!currentUserMessage?.trim() || isMessageLoading}
      className="ms-[12px] bg-primary text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 h-14 min-h-14 px-[16px] md:px-[24px] gap-[12px] flex shrink-0 items-center justify-center hover:bg-primary-hover self-end rounded"
      aria-label={t('chat.send')}
    >
      <span className="text-base font-semibold">{t('chat.send')}</span>
      <span className="w-5 h-5 stroke-white">
        <svg viewBox="0 0 24 24">
          <path d="m13.9 5.4-.7.7 5.3 5.4H3v1h15.5l-5.3 5.4.7.7 6.6-6.6-6.6-6.6z"></path>
        </svg>
      </span>
    </button>
  );
};

export default React.memo(Send);

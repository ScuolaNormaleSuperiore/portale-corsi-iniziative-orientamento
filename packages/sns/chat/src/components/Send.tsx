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
      className="ms-2 bg-primary text-white text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 min-h-14 px-4 flex items-center justify-center hover:bg-primary-hover self-end rounded-md relative -left-px"
      aria-label={t('chat.send')}
    >
      <span className="grow me-2 text-lg font-semibold">{t('chat.send')}</span>
      <span className="w-5 h-5 stroke-white">
        <svg viewBox="0 0 24 24">
          <path d="m13.9 5.4-.7.7 5.3 5.4H3v1h15.5l-5.3 5.4.7.7 6.6-6.6-6.6-6.6z"></path>
        </svg>
      </span>
    </button>
  );
};

export default React.memo(Send);

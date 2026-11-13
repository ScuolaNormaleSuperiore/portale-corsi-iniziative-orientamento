import clsx from 'clsx';
import React from 'react';
import { useTranslation } from 'react-i18next';

const FloatingNudge: React.FC<{ isOpen: boolean; onClose: () => void; onNudgeClick: () => void }> = ({
  isOpen,
  onClose,
  onNudgeClick,
}) => {
  const { t } = useTranslation();
  return (
    <div
      className={clsx('sns-bot-nudge', {
        show: isOpen,
      })}
      onClick={onNudgeClick}
    >
      <button
        className="x"
        aria-label={t('floating.nudge.close')}
        onClick={(ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          onClose();
        }}
      >
        &times;
      </button>
      <b>{t('floating.nudge.heading')}</b>
      <p>{t('floating.nudge.description')}</p>
    </div>
  );
};

export default React.memo(FloatingNudge);

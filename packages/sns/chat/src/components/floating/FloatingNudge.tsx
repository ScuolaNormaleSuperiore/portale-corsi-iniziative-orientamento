import clsx from 'clsx';
import React from 'react';

const FloatingNudge: React.FC<{ isOpen: boolean; onClose: () => void; onNudgeClick: () => void }> = ({
  isOpen,
  onClose,
  onNudgeClick,
}) => {
  return (
    <div
      className={clsx('sns-bot-nudge', {
        show: isOpen,
      })}
      onClick={onNudgeClick}
    >
      <button
        className="x"
        aria-label="Chiudi"
        onClick={(ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          onClose();
        }}
      >
        &times;
      </button>
      <b>Ciao! Sono l&apos;assistente OrientaMenti</b>
      <p>Posso aiutarti con corsi, scadenze e candidature. Scrivimi quando vuoi.</p>
    </div>
  );
};

export default React.memo(FloatingNudge);

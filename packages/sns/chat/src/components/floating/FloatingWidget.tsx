import { FC, ReactNode, useEffect, useRef, useState } from 'react';
import '@rootStyles/design-tokens-italia.css';
import '@rootStyles/bootstrap-italia.min.css';
import './FloatingWidget.css';
import FloatingNudge from './FloatingNudge';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

const FloatingSymbols: FC = () => (
  <>
    <svg
      aria-hidden="true"
      focusable="false"
      className="absolute w-0 h-0 overflow-hidden"
      xmlns="http://www.w3.org/2000/svg"
    >
      <symbol id="it-comment" viewBox="0 0 24 24">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h2v5.4l1.7-1.7 3.7-3.7H19c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm1 12c.1.5-.3.9-.8 1H12l-4 4v-4H5c-.5.1-.9-.3-1-.8V5c-.1-.5.3-.9.8-1H19c.5-.1.9.3 1 .8V15zM9 10c.1.5-.3.9-.8 1H8c-.5.1-.9-.3-1-.8V10c-.1-.5.3-.9.8-1H8c.5-.1.9.3 1 .8v.2zm4 0c0 .6-.4 1-1 1s-1-.4-1-1 .4-1 1-1 1 .4 1 1zm4 0c0 .6-.4 1-1 1s-1-.4-1-1 .4-1 1-1 1 .4 1 1z"></path>
      </symbol>
      <symbol id="it-arrow-right" viewBox="0 0 24 24">
        <path d="m13.9 5.4-.7.7 5.3 5.4H3v1h15.5l-5.3 5.4.7.7 6.6-6.6-6.6-6.6z"></path>
      </symbol>
      <symbol id="it-close-big" viewBox="0 0 24 24">
        <path d="m12.7 12 6.7 6.6-.8.8-6.6-6.7-6.6 6.7-.8-.8 6.7-6.6-6.7-6.6.8-.8 6.6 6.7 6.6-6.7.8.8-6.7 6.6z"></path>
      </symbol>
    </svg>
  </>
);

const FloatingIcon: FC = () => (
  <svg className="icon stroke-white" aria-hidden="true">
    <use href="#it-comment"></use>
  </svg>
);

const FloatingModal: FC<{ children: ReactNode; open: boolean; onClose: () => void }> = ({
  children,
  open,
  onClose,
}) => {
  const { t } = useTranslation();

  return (
    <div
      className={`sns-bot-panel ${open && 'open'}`}
      id="snsBotPanel"
      role="region"
      aria-label={t('floating.modal.title')}
    >
      <div className="sns-bot-head">
        <span className="avatar">
          <svg className="icon" aria-hidden="true">
            <use href="#it-comment"></use>
          </svg>
        </span>
        <div className="t">
          <div className="n">{t('floating.modal.title')}</div>
          <div className="s">
            <span className="d"></span> {t('floating.modal.subtitle')}
          </div>
        </div>
        <button className="close" aria-label="Chiudi" data-focus-mouse="false" onClick={onClose}>
          <svg className="icon" aria-hidden="true">
            <use href="#it-close-big"></use>
          </svg>
        </button>
      </div>
      <div
        className="sns-bot-body"
        id="snsBotBody"
        tabIndex={0}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Conversazione"
        data-focus-mouse="false"
      >
        {children}
      </div>
    </div>
  );
};

const NUDGE_STORAGE_KEY = 'snsBotNudge';
const OPEN_EVENT = 'sns-chat-open';

export const FloatingWidget: FC<{ children: ReactNode }> = ({ children }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [nudgeIsOpen, setNudgeIsOpen] = useState(false);
  const [focusInputRequest, setFocusInputRequest] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleNudgeClose = () => {
    localStorage.setItem(NUDGE_STORAGE_KEY, '1');
    setNudgeIsOpen(false);
  };

  const handleNudgeClick = () => {
    setNudgeIsOpen(false);
    setOpen(true);
  };

  const handleModalClose = () => {
    setOpen(false);

    setTimeout(() => {
      triggerRef.current?.focus({
        focusVisible: true,
      });
    });
  };

  useEffect(() => {
    if (localStorage.getItem(NUDGE_STORAGE_KEY)) return;
    setTimeout(() => {
      setNudgeIsOpen(true);
    }, 2000);

    setTimeout(() => {
      setNudgeIsOpen(false);
    }, 11000);
  }, []);

  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  // Apertura dall'esterno (skiplink "Vai all'assistente virtuale" nel layout): apre il pannello
  // e porta il focus sul campo di testo, così chi naviga da tastiera o con screen reader ci arriva subito.
  useEffect(() => {
    const openFromOutside = () => {
      setNudgeIsOpen(false);
      setOpen(true);
      setFocusInputRequest((n) => n + 1);
    };
    window.addEventListener(OPEN_EVENT, openFromOutside);
    return () => window.removeEventListener(OPEN_EVENT, openFromOutside);
  }, []);

  // Dopo il render il pannello è visibile (display: flex) e il campo è focusabile.
  useEffect(() => {
    if (!focusInputRequest) return;
    const root = triggerRef.current?.getRootNode() as ShadowRoot | Document | undefined;
    root?.querySelector<HTMLTextAreaElement>('#chat-input')?.focus();
  }, [focusInputRequest]);

  return (
    <>
      <FloatingSymbols />
      <FloatingModal open={open} onClose={handleModalClose}>
        {children}
      </FloatingModal>
      <button
        ref={triggerRef}
        className={clsx('btn btn-primary assistant-launch d-flex gap-2 items-center fixed bottom-0 right-0 m-4', {
          invisible: open,
        })}
        data-open-chatbot=""
        aria-controls="snsBotPanel"
        aria-expanded={!!open}
        aria-label={t('floating.trigger.label')}
        data-focus-mouse={!!open}
        onClick={() => setOpen(true)}
      >
        <FloatingIcon />
        <span>{t('floating.trigger.text')}</span>
      </button>
      <FloatingNudge isOpen={nudgeIsOpen} onClose={handleNudgeClose} onNudgeClick={handleNudgeClick} />
    </>
  );
};

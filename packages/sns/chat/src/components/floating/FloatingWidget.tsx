import { FC, ReactNode, useEffect, useState } from 'react';
import '@rootStyles/design-tokens-italia.css';
import '@rootStyles/bootstrap-italia.min.css';
import './FloatingWidget.css';
import FloatingNudge from './FloatingNudge';
import clsx from 'clsx';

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
}) => (
  <div
    className={`sns-bot-panel ${open && 'open'}`}
    id="snsBotPanel"
    role="region"
    aria-label="Assistente Orientamento"
  >
    <div className="sns-bot-head">
      <span className="avatar">
        <svg className="icon" aria-hidden="true">
          <use href="#it-comment"></use>
        </svg>
      </span>
      <div className="t">
        <div className="n">Assistente Orientamento</div>
        <div className="s">
          <span className="d"></span> Di solito risponde subito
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
    {/* <div className="sns-bot-link">
      In alternativa, <a href="parla-con-noi.html">vai alla pagina “Parla con noi”</a>
    </div>
    <div className="sns-bot-foot">
      <input
        className="form-control"
        type="text"
        id="snsBotInput"
        aria-label="Scrivi un messaggio"
        placeholder="Scrivi un messaggio…"
        autoComplete="off"
        data-focus-mouse="false"
      />
      <button className="btn btn-primary" id="snsBotSend" aria-label="Invia">
        <svg className="icon" aria-hidden="true">
          <use href="#it-arrow-right"></use>
        </svg>
      </button>
    </div> */}
  </div>
);

const NUDGE_STORAGE_KEY = 'snsBotNudge';

export const FloatingWidget: FC<{ children: ReactNode }> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [nudgeIsOpen, setNudgeIsOpen] = useState(false);

  const handleNudgeClose = () => {
    localStorage.setItem(NUDGE_STORAGE_KEY, '1');
    setNudgeIsOpen(false);
  };

  const handleNudgeClick = () => {
    setNudgeIsOpen(false);
    setOpen(true);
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

  return (
    <>
      <FloatingSymbols />
      <FloatingModal open={open} onClose={() => setOpen(false)}>
        {children}
      </FloatingModal>
      <button
        className={clsx('btn btn-primary assistant-launch d-flex gap-2 items-center fixed bottom-0 right-0 m-4', {
          invisible: open,
        })}
        data-open-chatbot=""
        aria-controls="snsBotPanel"
        aria-expanded={!!open}
        aria-label="Apri l’assistente orientamento"
        data-focus-mouse={!!open}
        onClick={() => setOpen(true)}
      >
        <FloatingIcon />
        <span>Hai una domanda?</span>
      </button>
      <FloatingNudge isOpen={nudgeIsOpen} onClose={handleNudgeClose} onNudgeClick={handleNudgeClick} />
    </>
  );
};

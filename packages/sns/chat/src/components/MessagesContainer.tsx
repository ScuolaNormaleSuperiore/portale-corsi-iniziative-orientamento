import React, { useRef, useState, useEffect } from 'react';
import Messages from './Messages';
import { useAtomValue } from 'jotai';
import { isMessageLoadingAtom } from '@atoms/messages';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import { rootAttributesAtom } from '@atoms/rootAttributes';

const MessagesContainer = () => {
  const parentRef = useRef<HTMLDivElement>(null);
  const [visibleHeight, setVisibleHeight] = useState<number | null>(null);
  const isMessageLoading = useAtomValue(isMessageLoadingAtom);
  const { t } = useTranslation();
  const rootAttributes = useAtomValue(rootAttributesAtom);
  const isFloating = !!rootAttributes?.isFloating;

  const updateHeight = () => {
    if (parentRef.current) {
      const rect = parentRef.current.getBoundingClientRect();
      setVisibleHeight(window.innerHeight - rect.top - 90);
    }
  };

  // Solo nel widget flottante l'altezza dipende dalla finestra; nella pagina /chat l'area
  // riempie il riquadro di altezza fissa (ricalcolarla a ogni scroll la faceva cambiare).
  useEffect(() => {
    if (!isFloating) return;
    updateHeight();
    window.addEventListener('resize', updateHeight);
    window.addEventListener('scroll', updateHeight);

    return () => {
      window.removeEventListener('resize', updateHeight);
      window.removeEventListener('scroll', updateHeight);
    };
  }, [isFloating]);

  return (
    <>
      <div className="chat-status sr-only" role="status" aria-live="polite" aria-atomic="true">
        {isMessageLoading ? t('chat.loading.sr') : ''}
      </div>
      <section
        ref={parentRef}
        className={clsx('flex flex-col w-full pb-2 lg:pb-4', {
          'lg:h-[525px] lg:min-h-96 h-[350px] min-h-64 flex-grow': isFloating,
          'flex-1 min-h-0 px-[16px] md:pl-[28px] md:pr-[16px]': !isFloating,
          'px-0 md:px-0': isFloating,
        })}
        tabIndex={0}
        role="log"
        aria-live="polite"
        aria-labelledby="chat-heading"
        id="messages-container"
      >
        <span id="chat-heading" className="sr-only">
          {t('chat.heading.sr')}
        </span>
        <Messages visibleHeight={isFloating ? visibleHeight : null} />
      </section>
    </>
  );
};

export default React.memo(MessagesContainer);

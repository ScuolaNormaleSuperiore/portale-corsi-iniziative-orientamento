import React, { FC } from 'react';
import { motion } from 'framer-motion';
import { isDevelopment } from '@utils/env';
import { useAtomValue, useSetAtom } from 'jotai';
import { isLeftColumnCollapsedAtom, isPanelOpenAtom, toggleLeftColumnAtom, togglePanelAtom } from '@atoms/layout';
import { rootAttributesAtom } from '@atoms/rootAttributes';
import Panel from '@components/Panel';
import ButtonToggleColumn from '@components/ButtonToggleColumn';
import MessagesContainer from '@components/MessagesContainer';
import Input from '@components/Input';
import Send from '@components/Send';
import Title from '@components/Title';
import Info from '@components/Info';
import clsx from 'clsx';
import './App.css';
import { FloatingWidget } from '@components/floating/FloatingWidget';
import FloatingSend from '@components/floating/FloatingSend';
import FloatingPageLink from '@components/floating/FloatingPageLink';

const DevHeader: FC = () => (
  <>
    <div className="w-full h-12 bg-primary-darker" />
    <div className="w-full h-20 lg:h-44 bg-white" />
  </>
);

const DevFooter: FC = () => (
  <>
    <div className="w-full h-[28.125rem] bg-primary" />
    <div className="w-full h-20 bg-primary-darker" />
  </>
);

const LeftColumn: FC<{ isCollapsed: boolean; onToggle: () => void }> = ({ isCollapsed, onToggle }) => (
  <div
    className={clsx(
      'relative bg-[#e8f3f6] hidden overflow-y-auto lg:flex flex-col py-8 scrollbar-thin scrollbar-thumb-[#b8d9e2] scrollbar-track-transparent',
      {
        'px-8': !isCollapsed,
      },
    )}
    id="chat-contacts-sidebar"
  >
    <motion.div
      className="flex flex-col gap-6 w-full"
      animate={{
        alignItems: isCollapsed ? 'center' : 'flex-start',
        flexDirection: isCollapsed ? 'row' : 'column',
        justifyContent: isCollapsed ? 'center' : 'flex-start',
        transition: { duration: 0.3 },
      }}
    >
      <ButtonToggleColumn
        className={clsx('hidden lg:flex', { 'absolute top-2 right-2': !isCollapsed })}
        handler={onToggle}
        ariaControlId="chat-contacts-sidebar"
      />
      {!isCollapsed && <Info />}
    </motion.div>
  </div>
);

const ChatArea: FC<{
  hasInfo: boolean;
  isPanelOpen: boolean;
  togglePanel: () => void;
  isFloating?: boolean;
}> = ({ hasInfo, isPanelOpen, togglePanel, isFloating }) => (
  <div
    className={clsx('flex flex-col relative', {
      'grow overflow-hidden': isFloating,
      'h-full min-h-0 overflow-hidden': !isFloating,
    })}
  >
    <div
      className={clsx('flex flex-col gap-6 lg:gap-7 container mx-auto max-w-screen-xl flex-grow min-h-0', {
        'p-0': isFloating,
      })}
    >
      {!isFloating && (
        <div className="px-[16px] pt-[24px] md:px-[28px] md:pt-[40px] gap-[16px] flex flex-col">
          {hasInfo && (
            <>
              <ButtonToggleColumn
                className="lg:hidden self-start"
                handler={togglePanel}
                ariaTags={{
                  'aria-haspopup': 'dialog' as const,
                }}
                ariaControlId="chat-contacts-sidebar-mobile"
              />
              <Panel isOpen={isPanelOpen} onClose={togglePanel} />
            </>
          )}
          <Title />
        </div>
      )}
      <MessagesContainer />
    </div>
    <div
      className={clsx('bg-white sticky bottom-0', {
        'pb-3': isFloating,
        'px-[16px] pt-[16px] pb-[24px] md:px-[28px] md:pb-[40px]': !isFloating,
      })}
    >
      {isFloating && <FloatingPageLink />}
      <div className="flex relative items-center container mx-auto max-w-screen-xl">
        <Input />
        {!isFloating && <Send />}
        {isFloating && <FloatingSend />}
      </div>
    </div>
  </div>
);

const App: FC = () => {
  const rootAttributes = useAtomValue(rootAttributesAtom);
  const isLeftColumnCollapsed = useAtomValue(isLeftColumnCollapsedAtom);
  const isPanelOpen = useAtomValue(isPanelOpenAtom);
  const toggleLeftColumn = useSetAtom(toggleLeftColumnAtom);
  const togglePanel = useSetAtom(togglePanelAtom);

  const hasInfo = (rootAttributes?.info?.items && rootAttributes.info.items.length > 0) || false;
  const isFloating = !!rootAttributes?.isFloating;

  return (
    <>
      {isFloating && (
        <FloatingWidget>
          <ChatArea hasInfo={hasInfo} isPanelOpen={isPanelOpen} togglePanel={togglePanel} isFloating={isFloating} />
        </FloatingWidget>
      )}
      {!isFloating && (
        <>
          {isDevelopment && <DevHeader />}
          <section
            className={clsx('w-full h-full text-black', {
              'lg:grid-cols-[50px_1fr]': isLeftColumnCollapsed && hasInfo,
              'grid auto-cols-[1fr] lg:grid-cols-[1fr_2fr] grid-rows-[minmax(0,1fr)]': hasInfo,
            })}
          >
            {hasInfo && <LeftColumn isCollapsed={isLeftColumnCollapsed} onToggle={toggleLeftColumn} />}
            <ChatArea hasInfo={hasInfo} isPanelOpen={isPanelOpen} togglePanel={togglePanel} />
          </section>
          {isDevelopment && <DevFooter />}
        </>
      )}
    </>
  );
};

export default React.memo(App);

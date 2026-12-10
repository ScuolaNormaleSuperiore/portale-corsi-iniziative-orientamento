import React from 'react';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { AvatarProps } from '../types/avatar';
import { useAtomValue } from 'jotai';
import { rootAttributesAtom } from '@atoms/rootAttributes';

import DefaultUserAvatar from '@assets/images/user-avatar.svg';
import DefaultAssistantAvatar from '@assets/images/assistant-avatar.svg';

const Avatar: React.FC<AvatarProps> = ({ role = 'assistant' }) => {
  return (
    <div
      className={clsx('overflow-hidden w-8 h-8 min-w-8 min-h-8 md:w-10 md:h-10 md:min-w-10 md:min-h-10 rounded bg-[#e8f3f6] self-start sticky top-0')}
    >
      <div className="relative w-full h-full">
        {role === 'user' && <UserAvatar />}
        {role === 'assistant' && <AssistantAvatar />}
      </div>
    </div>
  );
};

const AssistantAvatar = () => {
  const { t } = useTranslation();

  return (
    <img
      src={DefaultAssistantAvatar}
      alt={t('avatar.assistant.alt')}
      role="presentation"
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6"
      loading="lazy"
      width={24}
      height={24}
    />
  );
};

const UserAvatar = () => {
  const { t } = useTranslation();
  const { userAvatar } = useAtomValue(rootAttributesAtom);

  if (userAvatar) {
    return (
      <div
        role="presentation"
        className="absolute w-full h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          backgroundImage: `url(${userAvatar})`,
          backgroundPosition: 'center center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      />
    );
  }

  return (
    <img
      src={DefaultUserAvatar}
      alt={t('avatar.user.alt')}
      role="presentation"
      loading="lazy"
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5"
      width={20}
      height={20}
    />
  );
};

export default React.memo(Avatar);

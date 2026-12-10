import React from 'react';
import { useTranslation } from 'react-i18next';

const FloatingPageLink: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="sns-bot-link">
      {t('floating.link.0')}, <a href="/chat">{t('floating.link.1')}</a>
    </div>
  );
};

export default React.memo(FloatingPageLink);

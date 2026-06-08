import React from 'react';
import { useTranslation } from 'react-i18next';

export function Common() {
  const { t } = useTranslation();
  return <div>{t('common_component')}</div>;
}

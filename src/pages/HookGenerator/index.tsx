import React from 'react';
import { useTranslation } from 'react-i18next';

export default function HookGeneratorPage() {
  const { t } = useTranslation();
  return <div>{t('hook_generator')}</div>;
}

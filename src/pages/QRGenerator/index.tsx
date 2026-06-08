import React from 'react';
import { useTranslation } from 'react-i18next';

export default function QRGeneratorPage() {
  const { t } = useTranslation();
  return <div>{t('qr_generator')}</div>;
}

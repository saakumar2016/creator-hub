import React from 'react';
import { useTranslation } from 'react-i18next';

export default function ImageToPdfPage() {
  const { t } = useTranslation();
  return <div>{t('image_to_pdf')}</div>;
}

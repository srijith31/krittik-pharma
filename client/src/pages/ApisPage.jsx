import React from 'react';
import CatalogSection from '../components/CatalogSection';

const COLUMNS = [
  { header: 'S.NO', key: 'sno', width: '64px' },
  { header: 'NAME OF THE PRODUCT', key: 'name' },
  { header: 'THERAPEUTIC CATEGORY', key: 'therapeuticCategory', width: '240px' },
];

export default function ApisPage() {
  return <CatalogSection category="apis" title="API'S" columns={COLUMNS} limit={20} />;
}

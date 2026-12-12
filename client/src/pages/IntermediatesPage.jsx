import React from 'react';
import CatalogSection from '../components/CatalogSection';

const COLUMNS = [
  { header: 'S.NO', key: 'sno', width: '52px' },
  { header: 'CAS NO', key: 'casNo', width: '115px' },
  { header: 'NAME OF THE PRODUCT', key: 'name' },
  { header: 'PURPOSE', key: 'purpose', width: '175px' },
];

export default function IntermediatesPage() {
  return (
    <CatalogSection
      category="intermediates"
      title="INTERMEDIATES"
      columns={COLUMNS}
      limit={18}
    />
  );
}

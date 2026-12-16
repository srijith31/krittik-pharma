import React from 'react';
import CatalogSection from '../components/CatalogSection';

const COLUMNS = [
  { header: 'S.NO', key: 'sno', width: '56px' },
  { header: 'CAS NO', key: 'casNo', width: '125px' },
  { header: 'INTERMEDIATES', key: 'name' },
  { header: 'API', key: 'purpose', width: '210px' },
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

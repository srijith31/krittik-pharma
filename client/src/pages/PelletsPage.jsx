import React from 'react';
import CatalogSection from '../components/CatalogSection';

const DRUG_PRODUCT_COLUMNS = [
  { header: 'S. No.', key: 'sno', width: '76px' },
  { header: 'Name of the Product', key: 'name' },
];

const PELLET_COLUMNS = [
  { header: 'S. NO', key: 'sno', width: '68px' },
  { header: 'PRODUCT NAME', key: 'name' },
  { header: 'STRENGTH (%)', key: 'strength', width: '220px' },
];

const COMBINATION_COLUMNS = [
  { header: 'S.NO', key: 'sno', width: '56px' },
  { header: 'PRODUCT NAME', key: 'name' },
  { header: 'STRENGTH (mg)', key: 'strengthMg', width: '175px' },
  { header: 'FILL WEIGHT (mg)', key: 'fillWeightMg', width: '130px' },
];

export default function PelletsPage() {
  return (
    <>
      <CatalogSection
        category="drug-products"
        title="LIST OF DRUG PRODUCTS"
        columns={DRUG_PRODUCT_COLUMNS}
        limit={25}
        formatSno={(val) => `${val}.`}
      />
      <CatalogSection
        category="pellets"
        title="SPECIALITY CHEMICALS & PELLETS"
        columns={PELLET_COLUMNS}
        limit={25}
        grayBg
        formatSno={(val) => `${val}.`}
      />
      <CatalogSection
        category="combinations"
        title="COMBINATION PRODUCTS"
        columns={COMBINATION_COLUMNS}
        limit={12}
        formatSno={(val) => `${val}.`}
      />
    </>
  );
}

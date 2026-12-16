import express from 'express';
import mongoose from 'mongoose';
import PDFDocument from 'pdfkit';
import {
  ApiProduct,
  IntermediateProduct,
  PelletProduct,
  CombinationProduct,
  DrugProduct,
} from '../models/Catalog.js';
import {
  apiProducts,
  intermediateProducts,
  pelletProducts,
  combinationProducts,
} from '../seed/catalogData.js';
import { drugProducts } from '../seed/drugProductsData.js';

const router = express.Router();

const CATALOG_CONFIG = {
  apis: {
    model: ApiProduct,
    fallback: apiProducts,
    defaultLimit: 20,
    title: "API'S",
    columns: [
      { header: 'S.NO', key: 'sno', width: 55 },
      { header: 'NAME OF THE PRODUCT', key: 'name', width: 250 },
      { header: 'THERAPEUTIC CATEGORY', key: 'therapeuticCategory', width: 200 },
    ],
  },
  intermediates: {
    model: IntermediateProduct,
    fallback: intermediateProducts,
    defaultLimit: 18,
    title: 'INTERMEDIATES',
    columns: [
      { header: 'S.NO', key: 'sno', width: 45 },
      { header: 'CAS NO', key: 'casNo', width: 95 },
      { header: 'INTERMEDIATES', key: 'name', width: 225 },
      { header: 'API', key: 'purpose', width: 140 },
    ],
  },
  pellets: {
    model: PelletProduct,
    fallback: pelletProducts,
    defaultLimit: 25,
    title: 'SPECIALITY CHEMICALS & PELLETS',
    columns: [
      { header: 'S. NO', key: 'sno', width: 55 },
      { header: 'PRODUCT NAME', key: 'name', width: 270 },
      { header: 'STRENGTH (%)', key: 'strength', width: 180 },
    ],
  },
  combinations: {
    model: CombinationProduct,
    fallback: combinationProducts,
    defaultLimit: 12,
    title: 'COMBINATION PRODUCTS',
    columns: [
      { header: 'S.NO', key: 'sno', width: 45 },
      { header: 'PRODUCT NAME', key: 'name' , width: 235 },
      { header: 'STRENGTH (mg)', key: 'strengthMg', width: 125 },
      { header: 'FILL WEIGHT (mg)', key: 'fillWeightMg', width: 100 },
    ],
  },
  'drug-products': {
    model: DrugProduct,
    fallback: drugProducts,
    defaultLimit: 25,
    title: 'LIST OF DRUG PRODUCTS',
    columns: [
      { header: 'S. No.', key: 'sno', width: 65 },
      { header: 'Name of the Product', key: 'name', width: 440 },
    ],
  },
};

async function fetchCatalogItems(category) {
  const config = CATALOG_CONFIG[category];
  if (!config) return null;

  if (mongoose.connection.readyState === 1) {
    const docs = await config.model.find().sort({ sno: 1 }).lean();
    if (docs.length > 0) return docs;
  }
  return config.fallback;
}

router.get('/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const config = CATALOG_CONFIG[category];
    if (!config) {
      return res.status(404).json({ error: 'Unknown product category' });
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, parseInt(req.query.limit, 10) || config.defaultLimit);
    const query = String(req.query.q || '').trim().toLowerCase();

    const allItems = await fetchCatalogItems(category);
    const filteredItems = query
      ? allItems.filter((item) =>
          Object.values(item).some((val) => String(val ?? '').toLowerCase().includes(query))
        )
      : allItems;

    const totalItems = filteredItems.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;
    const items = filteredItems.slice(start, start + limit);

    res.json({
      category,
      page: safePage,
      limit,
      totalItems,
      totalPages,
      items,
    });
  } catch (err) {
    console.error('Error fetching catalog:', err);
    res.status(500).json({ error: 'Failed to load catalog' });
  }
});

router.get('/:category/pdf', async (req, res) => {
  try {
    const { category } = req.params;
    const config = CATALOG_CONFIG[category];
    if (!config) {
      return res.status(404).json({ error: 'Unknown product category' });
    }

    const items = await fetchCatalogItems(category);
    const doc = new PDFDocument({ margin: 40, size: 'A4' });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="krittik-pharma-${category}.pdf"`
    );
    doc.pipe(res);

    doc.fontSize(16).fillColor('#3C3028').text('Krittik Pharma', { align: 'left' });
    doc.fontSize(9).fillColor('#65594F').text('sales@krittikpharma.com | +91 9502913132');
    doc.moveDown(0.8);
    doc.fontSize(14).fillColor('#A47752').text(config.title, { align: 'center' });
    doc.moveDown(1);

    const startX = 40;
    let y = doc.y;

    const drawRow = (rowValues, isHeader = false) => {
      const rowHeights = config.columns.map((col, idx) =>
        doc.heightOfString(String(rowValues[idx] ?? ''), {
          width: col.width - 10,
          align: 'left',
        })
      );
      const rowHeight = Math.max(...rowHeights, 14) + 10;

      if (y + rowHeight > doc.page.height - 50) {
        doc.addPage();
        y = 40;
      }

      let x = startX;
      config.columns.forEach((col, idx) => {
        doc
          .rect(x, y, col.width, rowHeight)
          .strokeColor('#dcdcdc')
          .lineWidth(0.7)
          .stroke();

        doc
          .font(isHeader ? 'Helvetica-Bold' : 'Helvetica')
          .fontSize(isHeader ? 8.5 : 8)
          .fillColor('#222222')
          .text(String(rowValues[idx] ?? ''), x + 5, y + 5, {
            width: col.width - 10,
            align: 'left',
          });
        x += col.width;
      });

      y += rowHeight;
    };

    drawRow(
      config.columns.map((c) => c.header),
      true
    );

    items.forEach((item) => {
      drawRow(config.columns.map((c) => item[c.key]));
    });

    doc.end();
  } catch (err) {
    console.error('Error generating PDF:', err);
    res.status(500).json({ error: 'Failed to generate PDF' });
  }
});

export default router;

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import productsRouter from './routes/products.js';
import enquiriesRouter from './routes/enquiries.js';
import { ensureSeeded } from './seed/seedDb.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/krittik_pharma';

app.use(cors());
app.use(express.json());

let dbInitPromise = null;
async function initDb() {
  if (dbInitPromise) return dbInitPromise;
  dbInitPromise = (async () => {
    if (process.env.VERCEL && !process.env.MONGODB_URI) return;
    try {
      await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 3000 });
      console.log('Connected to MongoDB');
      await ensureSeeded(false);
      console.log('Catalog data verified in MongoDB');
    } catch (err) {
      console.warn('MongoDB unavailable, running with seeded in-memory fallback:', err.message);
    }
  })();
  return dbInitPromise;
}

app.use(async (_req, _res, next) => {
  await initDb();
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'fallback',
  });
});

app.use('/api/products', productsRouter);
app.use('/api/enquiries', enquiriesRouter);

const clientDistPath = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

if (!process.env.VERCEL) {
  initDb().then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  });
}

export default app;

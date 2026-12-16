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
} from './catalogData.js';
import { drugProducts } from './drugProductsData.js';

export async function ensureSeeded(force = false) {
  const [apiCount, intCount, pelCount, combCount, drugCount] = await Promise.all([
    ApiProduct.countDocuments(),
    IntermediateProduct.countDocuments(),
    PelletProduct.countDocuments(),
    CombinationProduct.countDocuments(),
    DrugProduct.countDocuments(),
  ]);

  if (force || apiCount !== apiProducts.length) {
    await ApiProduct.deleteMany({});
    await ApiProduct.insertMany(apiProducts);
  }
  if (force || intCount !== intermediateProducts.length) {
    await IntermediateProduct.deleteMany({});
    await IntermediateProduct.insertMany(intermediateProducts);
  }
  if (force || pelCount !== pelletProducts.length) {
    await PelletProduct.deleteMany({});
    await PelletProduct.insertMany(pelletProducts);
  }
  if (force || combCount !== combinationProducts.length) {
    await CombinationProduct.deleteMany({});
    await CombinationProduct.insertMany(combinationProducts);
  }
  if (force || drugCount !== drugProducts.length) {
    await DrugProduct.deleteMany({});
    await DrugProduct.insertMany(drugProducts);
  }
}

import {
  ApiProduct,
  IntermediateProduct,
  PelletProduct,
  CombinationProduct,
} from '../models/Catalog.js';
import {
  apiProducts,
  intermediateProducts,
  pelletProducts,
  combinationProducts,
} from './catalogData.js';

export async function ensureSeeded(force = false) {
  const [apiCount, intCount, pelCount, combCount] = await Promise.all([
    ApiProduct.countDocuments(),
    IntermediateProduct.countDocuments(),
    PelletProduct.countDocuments(),
    CombinationProduct.countDocuments(),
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
}

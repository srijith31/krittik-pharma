import mongoose from 'mongoose';

const apiProductSchema = new mongoose.Schema({
  sno: { type: Number, required: true },
  name: { type: String, required: true },
  therapeuticCategory: { type: String, required: true },
});

const intermediateProductSchema = new mongoose.Schema({
  sno: { type: Number, required: true },
  casNo: { type: String, required: true },
  name: { type: String, required: true },
  purpose: { type: String, required: true },
});

const pelletProductSchema = new mongoose.Schema({
  sno: { type: Number, required: true },
  name: { type: String, required: true },
  strength: { type: String, required: true },
});

const combinationProductSchema = new mongoose.Schema({
  sno: { type: Number, required: true },
  name: { type: String, required: true },
  strengthMg: { type: String, required: true },
  fillWeightMg: { type: String, required: true },
});

const drugProductSchema = new mongoose.Schema({
  sno: { type: Number, required: true },
  name: { type: String, required: true },
});

export const ApiProduct = mongoose.model('ApiProduct', apiProductSchema);
export const IntermediateProduct = mongoose.model('IntermediateProduct', intermediateProductSchema);
export const PelletProduct = mongoose.model('PelletProduct', pelletProductSchema);
export const CombinationProduct = mongoose.model('CombinationProduct', combinationProductSchema);
export const DrugProduct = mongoose.model('DrugProduct', drugProductSchema);

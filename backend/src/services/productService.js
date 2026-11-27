import { Product } from "../models/Product.js";

export function priceToCents(value) {
  return Math.round(Number(value) * 100);
}

export function toApiProduct(product) {
  return {
    ...product,
    id: String(product.id),
    price: priceToCents(product.price),
  };
}

export async function listProducts(filters) {
  const products = await Product.findAvailable(filters);
  return products.map(toApiProduct);
}

export async function getProduct(id) {
  const product = await Product.findById(id);
  if (!product) return null;
  return toApiProduct(product);
}

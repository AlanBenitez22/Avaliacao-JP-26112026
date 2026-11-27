import { getProduct, listProducts } from "../services/productService.js";
import { HttpError } from "../services/orderService.js";

export async function getProducts(req, res, next) {
  try {
    res.json(await listProducts({ category: req.query.category, search: req.query.search }));
  } catch (error) {
    next(error);
  }
}

export async function getProductById(req, res, next) {
  try {
    const product = await getProduct(req.params.id);
    if (!product) throw new HttpError(404, "Produto não encontrado.");
    res.json(product);
  } catch (error) {
    next(error);
  }
}

import { pool } from "../config/database.js";
import { Product } from "../models/Product.js";
import { Order } from "../models/Order.js";
import { priceToCents } from "./productService.js";

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function normalizeItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new HttpError(400, "O pedido deve conter pelo menos um item.");
  }
  const merged = new Map();
  for (const item of items) {
    if (!item?.productId || !Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new HttpError(400, "Cada item precisa de productId e quantidade inteira maior ou igual a 1.");
    }
    merged.set(String(item.productId), (merged.get(String(item.productId)) ?? 0) + item.quantity);
  }
  return [...merged].map(([productId, quantity]) => ({ productId, quantity }));
}

async function buildSnapshot(items) {
  const normalized = normalizeItems(items);
  const ids = normalized.map(item => item.productId);
  const products = await Product.findByIds(ids);
  if (products.length !== ids.length) {
    throw new HttpError(404, "Um ou mais produtos não foram encontrados ou estão indisponíveis.");
  }
  const byId = new Map(products.map(product => [String(product.id), product]));
  let totalCents = 0;
  const snapshot = normalized.map(item => {
    const product = byId.get(item.productId);
    const unitPriceCents = priceToCents(product.price);
    const subtotalCents = unitPriceCents * item.quantity;
    totalCents += subtotalCents;
    return {
      productId: product.id,
      productName: product.name,
      unitPriceCents,
      quantity: item.quantity,
      subtotalCents,
    };
  });
  return { snapshot, totalCents };
}

export async function createOrder(payload) {
  const { snapshot, totalCents } = await buildSnapshot(payload.items);
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const codeResult = await client.query(
      "SELECT '#TEY-' || (1000 + nextval('orders_code_seq')) AS code",
    );
    const code = codeResult.rows[0].code;
    const orderResult = await client.query(
      `INSERT INTO orders (code, customer_name, notes, status, total)
       VALUES ($1, $2, $3, 'pendente', $4) RETURNING *`,
      [code, payload.customerName ?? null, payload.notes ?? null, (totalCents / 100).toFixed(2)],
    );
    const order = orderResult.rows[0];
    for (const item of snapshot) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, subtotal)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [order.id, item.productId, item.productName, (item.unitPriceCents / 100).toFixed(2),
          item.quantity, (item.subtotalCents / 100).toFixed(2)],
      );
    }
    await client.query("COMMIT");
    return Order.findById(order.id);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function listOrders(status) {
  if (status && !["pendente", "em_preparo", "concluido", "cancelado"].includes(status)) {
    throw new HttpError(400, "Status de filtro inválido.");
  }
  return Order.findAll(status);
}

export async function getOrder(id) {
  const order = await Order.findById(id);
  if (!order) throw new HttpError(404, "Pedido não encontrado.");
  return order;
}

export async function updateStatus(id, status) {
  if (!["pendente", "em_preparo", "concluido", "cancelado"].includes(status)) {
    throw new HttpError(400, "Status inválido.");
  }
  const result = await pool.query(
    "UPDATE orders SET status = $2, updated_at = NOW() WHERE id = $1 RETURNING id",
    [id, status],
  );
  if (!result.rowCount) throw new HttpError(404, "Pedido não encontrado.");
  return getOrder(id);
}

export async function deleteOrder(id) {
  const result = await pool.query("DELETE FROM orders WHERE id = $1", [id]);
  if (!result.rowCount) throw new HttpError(404, "Pedido não encontrado.");
}

export async function getSummary() {
  const result = await pool.query(
    `SELECT
       COUNT(*)::int AS total,
       COUNT(*) FILTER (WHERE status = 'pendente')::int AS pendente,
       COUNT(*) FILTER (WHERE status = 'em_preparo')::int AS em_preparo,
       COUNT(*) FILTER (WHERE status = 'concluido')::int AS concluido,
       COUNT(*) FILTER (WHERE status = 'cancelado')::int AS cancelado,
       COALESCE(SUM(total) FILTER (WHERE status <> 'cancelado'), 0) AS revenue
     FROM orders`,
  );
  return result.rows[0];
}

export async function updateOrder(id, payload) {
  await getOrder(id);
  const { snapshot, totalCents } = await buildSnapshot(payload.items);
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const orderResult = await client.query(
      `UPDATE orders SET customer_name = COALESCE($2, customer_name), notes = COALESCE($3, notes),
       total = $4, updated_at = NOW() WHERE id = $1 RETURNING *`,
      [id, payload.customerName, payload.notes, (totalCents / 100).toFixed(2)],
    );
    await client.query("DELETE FROM order_items WHERE order_id = $1", [id]);
    for (const item of snapshot) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, subtotal)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [id, item.productId, item.productName, (item.unitPriceCents / 100).toFixed(2),
          item.quantity, (item.subtotalCents / 100).toFixed(2)],
      );
    }
    await client.query("COMMIT");
    return Order.findById(orderResult.rows[0].id);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

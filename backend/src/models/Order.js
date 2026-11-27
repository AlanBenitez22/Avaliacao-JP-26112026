import { query } from "../config/database.js";

export class Order {
  static async findAll(status) {
    const params = [];
    let statusClause = "";
    if (status) {
      params.push(status);
      statusClause = "WHERE o.status = $1";
    }
    const result = await query(
      `SELECT o.*, COALESCE(
        json_agg(json_build_object(
          'id', oi.id, 'productId', oi.product_id, 'productName', oi.product_name,
          'unitPrice', oi.unit_price, 'quantity', oi.quantity, 'subtotal', oi.subtotal
        ) ORDER BY oi.id
      ) FILTER (WHERE oi.id IS NOT NULL), '[]') AS items
       FROM orders o LEFT JOIN order_items oi ON oi.order_id = o.id
       ${statusClause} GROUP BY o.id ORDER BY o.created_at DESC`,
      params,
    );
    return result.rows;
  }

  static async findById(id) {
    const result = await query(
      `SELECT o.*, COALESCE(
        json_agg(json_build_object(
          'id', oi.id, 'productId', oi.product_id, 'productName', oi.product_name,
          'unitPrice', oi.unit_price, 'quantity', oi.quantity, 'subtotal', oi.subtotal
        ) ORDER BY oi.id
      ) FILTER (WHERE oi.id IS NOT NULL), '[]') AS items
       FROM orders o LEFT JOIN order_items oi ON oi.order_id = o.id
       WHERE o.id = $1 GROUP BY o.id`,
      [id],
    );
    return result.rows[0] ?? null;
  }
}

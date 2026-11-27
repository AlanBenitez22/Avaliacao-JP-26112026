import { query } from "../config/database.js";

export class Product {
  static async findAvailable({ category, search } = {}) {
    const conditions = ["available = true"];
    const params = [];
    if (category) {
      params.push(category);
      conditions.push(`category = $${params.length}`);
    }
    if (search) {
      params.push(`%${search}%`);
      conditions.push(`(name ILIKE $${params.length} OR description ILIKE $${params.length})`);
    }
    const result = await query(
      `SELECT id, name, description, price, category, image_url, rarity, available, created_at, updated_at
       FROM products WHERE ${conditions.join(" AND ")} ORDER BY created_at, name`,
      params,
    );
    return result.rows;
  }

  static async findById(id) {
    const result = await query("SELECT * FROM products WHERE id = $1", [id]);
    return result.rows[0] ?? null;
  }

  static async findByIds(ids) {
    if (!ids.length) return [];
    const result = await query("SELECT * FROM products WHERE id = ANY($1::uuid[]) AND available = true", [ids]);
    return result.rows;
  }
}

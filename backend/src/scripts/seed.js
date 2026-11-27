import "dotenv/config";
import { pool } from "../config/database.js";
import { products } from "../seeds/productSeed.js";

export async function seed() {
  for (const product of products) {
    await pool.query(
      `INSERT INTO products (name, description, price, category, image_url, rarity, available)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (name) DO UPDATE SET
         description = EXCLUDED.description,
         price = EXCLUDED.price,
         category = EXCLUDED.category,
         image_url = EXCLUDED.image_url,
         rarity = EXCLUDED.rarity,
         available = EXCLUDED.available,
         updated_at = NOW()`,
      [product.name, product.description, product.price, product.category, product.imageUrl || null,
        product.rarity, product.available],
    );
  }
}

if (process.argv[1]?.endsWith("seed.js")) {
  seed()
    .then(() => { console.log("Produtos semeados."); return pool.end(); })
    .catch(error => { console.error(error); process.exit(1); });
}

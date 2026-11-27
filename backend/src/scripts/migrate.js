import "dotenv/config";
import { pool } from "../config/database.js";

export async function migrate() {
  await pool.query(`CREATE EXTENSION IF NOT EXISTS pgcrypto`);
  await pool.query(`CREATE SEQUENCE IF NOT EXISTS orders_code_seq`);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      name varchar(160) NOT NULL,
      description text NOT NULL,
      price numeric(10,2) NOT NULL CHECK (price >= 0),
      category varchar(80) NOT NULL,
      image_url text,
      rarity integer NOT NULL DEFAULT 4 CHECK (rarity IN (4, 5)),
      available boolean NOT NULL DEFAULT true,
      created_at timestamptz NOT NULL DEFAULT NOW(),
      updated_at timestamptz NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      code varchar(32),
      customer_name varchar(160),
      notes text,
      status varchar(20) NOT NULL DEFAULT 'pendente'
        CHECK (status IN ('pendente', 'em_preparo', 'concluido', 'cancelado')),
      total numeric(10,2) NOT NULL DEFAULT 0 CHECK (total >= 0),
      created_at timestamptz NOT NULL DEFAULT NOW(),
      updated_at timestamptz NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS order_items (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id uuid NOT NULL REFERENCES products(id),
      product_name varchar(160) NOT NULL,
      unit_price numeric(10,2) NOT NULL CHECK (unit_price >= 0),
      quantity integer NOT NULL CHECK (quantity >= 1),
      subtotal numeric(10,2) NOT NULL CHECK (subtotal >= 0),
      created_at timestamptz NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query("CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status)");
  await pool.query("CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id)");
  await pool.query("CREATE INDEX IF NOT EXISTS idx_products_category ON products(category)");
  await pool.query("CREATE UNIQUE INDEX IF NOT EXISTS uq_products_name ON products(name)");
}

if (process.argv[1]?.endsWith("migrate.js")) {
  migrate()
    .then(() => { console.log("Migrations aplicadas."); return pool.end(); })
    .catch(error => { console.error(error); process.exit(1); });
}

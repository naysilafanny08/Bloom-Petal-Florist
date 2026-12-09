import { neon } from "@neondatabase/serverless";

export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  image_url: string | null;
  created_at: string;
};

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL belum diatur. Lihat .env.example.");
  }
  return neon(url);
}

// Pastikan file gambar berikut tersedia di folder public/images/ (atau ganti sesuai nama file fotomu)
const SEED: Omit<Product, "id" | "created_at">[] = [
  {
    name: "Bucket Rose",
    price: 185000,
    description: "12 tangkai mawar merah segar dengan wrapping kraft elegan, cocok untuk anniversary.",
    image_url: "/images/rose.jpg",
  },
  {
    name: "Bucket Baby Breath",
    price: 150000,
    description: "Baby breath putih lembut dalam buket bulat, manis untuk hadiah wisuda atau ulang tahun.",
    image_url: "/images/BabyBreath.jpg",
  },
  {
    name: "Vas Lily",
    price: 240000,
    description: "Lily pink dan putih dalam vas kaca bening, harum dan tahan lama di meja tamu.",
    image_url: "/images/lily.jpg",
  },
  {
    name: "Cupsleeve flower costum",
    price: 450000,
    description: "Cupsleeve paper berbentuk bunga yang bisa dicostum untuk mempercantik minuman cup.",
    image_url: "/images/cupsleeve.jpg",
  },
  {
    name: "Bucket Tulips Pastel",
    price: 275000,
    description: "Tulip warna pastel campur, dirangkai rapi dengan pita satin dan kartu ucapan.",
    image_url: "/images/tulips.jpg",
  },
];

// Dijalankan sekali per instance: buat tabel jika belum ada, pastikan kolom image_url ada, lalu isi seed jika kosong.
let ready: Promise<void> | null = null;

export function ensureDb() {
  if (!ready) {
    ready = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS products (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          price INTEGER NOT NULL CHECK (price >= 0),
          description TEXT NOT NULL DEFAULT '',
          image_url TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        ALTER TABLE products
        ADD COLUMN IF NOT EXISTS image_url TEXT
      `;
      const rows = await sql`SELECT COUNT(*)::int AS count FROM products`;
      if (rows[0].count === 0) {
        for (const p of SEED) {
          await sql`
            INSERT INTO products (name, price, description, image_url)
            VALUES (${p.name}, ${p.price}, ${p.description}, ${p.image_url})
          `;
        }
      }
    })().catch((err) => {
      ready = null; // izinkan retry pada request berikutnya
      throw err;
    });
  }
  return ready;
}

export async function listProducts(): Promise<Product[]> {
  await ensureDb();
  const sql = getSql();
  const rows = await sql`
    SELECT id, name, price, description, image_url, created_at::text AS created_at
    FROM products
    ORDER BY id DESC
  `;
  return rows as Product[];
}
"use server";

import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { ensureDb, getSql } from "@/lib/db";

export type FormState = { ok: boolean; message: string } | null;

const ALLOWED_TYPES = new Map<string, string>([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
]);

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function addProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(String(formData.get("price") ?? "").replace(/[^\d]/g, ""));
  const image = formData.get("image");

  if (name.length < 2) return { ok: false, message: "Nama produk minimal 2 karakter." };
  if (!Number.isInteger(price) || price <= 0) return { ok: false, message: "Isi harga dengan angka lebih dari 0." };
  if (price > 2_000_000_000) return { ok: false, message: "Harga terlalu besar." };
  if (description.length < 5) return { ok: false, message: "Deskripsi minimal 5 karakter." };

  if (!(image instanceof File) || image.size === 0) {
    return { ok: false, message: "Silakan pilih foto produk terlebih dahulu." };
  }

  const ext = ALLOWED_TYPES.get(image.type);
  if (!ext) {
    return { ok: false, message: "Format foto harus JPG, PNG, atau WebP." };
  }

  if (image.size > MAX_FILE_SIZE) {
    return { ok: false, message: "Ukuran foto maksimal 5MB." };
  }

  try {
    const bytes = Buffer.from(await image.arrayBuffer());
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });

    const fileName = `${Date.now()}-${crypto.randomUUID()}${ext}`;
    const filePath = path.join(uploadDir, fileName);
    await writeFile(filePath, bytes);

    const imageUrl = `/uploads/${fileName}`;

    await ensureDb();
    const sql = getSql();
    await sql`
      INSERT INTO products (name, price, description, image_url)
      VALUES (${name}, ${price}, ${description}, ${imageUrl})
    `;

    revalidatePath("/");
    return { ok: true, message: `"${name}" tersimpan di katalog.` };
  } catch {
    return { ok: false, message: "Gagal menyimpan. Periksa koneksi database lalu coba lagi." };
  }
}
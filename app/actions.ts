"use server";

import { revalidatePath } from "next/cache";
import { ensureDb, getSql } from "@/lib/db";

export type FormState = { ok: boolean; message: string } | null;

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

// Batas 1.5MB agar ukuran payload Server Action dan data Base64 di Neon tetap aman
const MAX_FILE_SIZE = 1.5 * 1024 * 1024;

export async function addProduct(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(String(formData.get("price") ?? "").replace(/[^\d]/g, ""));
  const image = formData.get("image");

  if (name.length < 2) {
    return { ok: false, message: "Nama produk minimal 2 karakter." };
  }

  if (!Number.isInteger(price) || price <= 0) {
    return { ok: false, message: "Isi harga dengan angka lebih dari 0." };
  }

  if (price > 2_000_000_000) {
    return { ok: false, message: "Harga terlalu besar." };
  }

  if (description.length < 5) {
    return { ok: false, message: "Deskripsi minimal 5 karakter." };
  }

  if (!(image instanceof File) || image.size === 0) {
    return { ok: false, message: "Silakan pilih foto produk terlebih dahulu." };
  }

  if (!ALLOWED_TYPES.has(image.type)) {
    return { ok: false, message: "Format foto harus JPG, PNG, atau WebP." };
  }

  if (image.size > MAX_FILE_SIZE) {
    return { ok: false, message: "Ukuran foto maksimal 1,5 MB." };
  }

  try {
    const bytes = Buffer.from(await image.arrayBuffer());
    const imageUrl = `data:${image.type};base64,${bytes.toString("base64")}`;

    await ensureDb();
    const sql = getSql();
    await sql`
      INSERT INTO products (name, price, description, image_url)
      VALUES (${name}, ${price}, ${description}, ${imageUrl})
    `;

    revalidatePath("/");
    return { ok: true, message: `"${name}" tersimpan di katalog.` };
  } catch (err) {
    console.error("Failed to save product:", err);
    return {
      ok: false,
      message: "Gagal menyimpan. Periksa koneksi database lalu coba lagi.",
    };
  }
}
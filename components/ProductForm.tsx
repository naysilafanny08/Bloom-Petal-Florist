"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { addProduct, type FormState } from "@/app/actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-bloom px-6 py-3 text-base font-bold text-white shadow-md shadow-bloom/30 transition hover:-translate-y-0.5 hover:bg-bloom-dark hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bloom disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
    >
      {pending ? "Menyimpan..." : "Simpan Produk"}
    </button>
  );
}

const field =
  "w-full rounded-2xl border border-mist bg-white px-4 py-3 text-ink placeholder:text-ink/50 transition focus:border-sky focus:outline-none focus:ring-4 focus:ring-sky/25";

export default function ProductForm() {
  const [state, action] = useActionState<FormState, FormData>(addProduct, null);
  const formRef = useRef<HTMLFormElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
      setPreview(null);
    }
  }, [state]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };

  return (
    <form ref={formRef} action={action} className="space-y-5">
      {/* Input Foto Produk */}
      <div>
        <label htmlFor="image" className="mb-1.5 block text-sm font-semibold text-ink">
          Foto Produk
        </label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/png, image/jpeg, image/webp"
          required
          onChange={handleImageChange}
          className="w-full cursor-pointer rounded-2xl border border-mist bg-white p-2 text-sm text-ink file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-bloom/15 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-bloom hover:file:bg-bloom/25 focus:border-sky focus:outline-none focus:ring-4 focus:ring-sky/25"
        />
        {preview && (
          <div className="mt-3 overflow-hidden rounded-2xl border border-mist">
            <img
              src={preview}
              alt="Preview foto produk"
              className="h-40 w-full object-cover"
            />
          </div>
        )}
      </div>

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink">
          Nama Produk
        </label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={80}
          placeholder="Contoh: Buket Peony Pink"
          className={field}
        />
      </div>

      <div>
        <label htmlFor="price" className="mb-1.5 block text-sm font-semibold text-ink">
          Harga (Rupiah)
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-ink/70">
            Rp
          </span>
          <input
            id="price"
            name="price"
            type="number"
            inputMode="numeric"
            min={1}
            required
            placeholder="175000"
            className={`${field} pl-12`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="mb-1.5 block text-sm font-semibold text-ink">
          Deskripsi singkat
        </label>
        <textarea
          id="description"
          name="description"
          required
          minLength={5}
          maxLength={240}
          rows={3}
          placeholder="Bunga apa saja, ukuran, dan cocok untuk momen apa."
          className={`${field} resize-none`}
        />
      </div>

      <SubmitButton />

      <p
        role="status"
        aria-live="polite"
        className={`min-h-[1.5rem] text-sm font-medium ${
          state?.ok ? "text-[#2f5d0e]" : "text-[#B3135F]"
        }`}
      >
        {state?.message}
      </p>
    </form>
  );
}
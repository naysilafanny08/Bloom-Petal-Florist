import ProductForm from "@/components/ProductForm";
import { listProducts, type Product } from "@/lib/db";

export const dynamic = "force-dynamic";

const rupiah = (n: number) => "Rp" + new Intl.NumberFormat("id-ID").format(n);

const TINTS = ["#EF3D8B", "#61D0F0", "#FFE26F", "#B5ED79"];

function Blossom({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12 shrink-0" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse
          key={r}
          cx="24"
          cy="12"
          rx="8"
          ry="11"
          fill={color}
          fillOpacity="0.55"
          transform={`rotate(${r} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="6" fill="#FFE26F" />
    </svg>
  );
}

const card = "rounded-3xl border border-mist bg-white p-6 shadow-soft sm:p-8";

export default async function Home() {
  let products: Product[] = [];
  let error: string | null = null;
  try {
    products = await listProducts();
  } catch (e) {
    error = e instanceof Error ? e.message : "Database tidak dapat dihubungi.";
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
        <header className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-mint to-leaf px-4 py-1.5 text-sm font-semibold text-[#243d0c]">
            <span className="h-2 w-2 rounded-full bg-[#3b7a0a]" />
            Data disimpan ke database Postgres
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-7xl">
            Bloom &amp; Petal Florist
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
            Rangkaian bunga segar dan buket custom untuk setiap momen spesial.
          </p>
          <p className="mt-3 text-sm font-semibold text-bloom-dark">
  Pesan lewat WhatsApp untuk pengiriman di hari yang sama.
</p>
        </header>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start">
          <section aria-labelledby="tambah" className={`${card} lg:sticky lg:top-8`}>
            <h2 id="tambah" className="font-display text-2xl font-semibold text-ink">
              Tambah Produk
            </h2>
            <p className="mb-6 mt-1 text-sm text-ink/75">Produk baru langsung muncul di daftar.</p>
            <ProductForm />
          </section>

          <section aria-labelledby="daftar" className={card}>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 id="daftar" className="font-display text-2xl font-semibold text-ink">
                Daftar Produk
              </h2>
              <span className="rounded-full bg-gradient-to-r from-mint to-leaf px-4 py-1.5 text-sm font-bold text-[#243d0c]">
                {products.length} produk
              </span>
            </div>

            {error ? (
              <div role="alert" className="rounded-2xl border border-bloom/40 bg-bloom/10 p-5 text-sm text-ink">
                <p className="font-semibold">Katalog belum bisa dimuat.</p>
                <p className="mt-1">{error}</p>
                <p className="mt-2 text-ink/75">
                  Pastikan <code className="font-mono">DATABASE_URL</code> sudah diisi, lalu muat ulang halaman.
                </p>
              </div>
            ) : products.length === 0 ? (
              <p className="rounded-2xl bg-mist/50 p-6 text-center text-ink/80">
                Belum ada produk. Tambahkan produk pertama lewat formulir.
              </p>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2">
                {products.map((p, i) => (
                  <li
                    key={p.id}
                    className="flex flex-col gap-3 rounded-2xl border border-mist bg-gradient-to-br from-white to-mist/40 p-5 transition hover:border-sky hover:shadow-soft"
                  >
                    {p.image_url ? (
                      <div className="overflow-hidden rounded-2xl border border-mist bg-mist/30">
                        <img
                          src={p.image_url}
                          alt={p.name}
                          className="h-44 w-full object-cover"
                        />
                      </div>
                    ) : null}

                    <div className="flex items-start gap-3">
                      {!p.image_url && <Blossom color={TINTS[i % TINTS.length]} />}
                      <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                        {p.name}
                      </h3>
                    </div>

                    <p className="flex-1 text-sm leading-relaxed text-ink/80">{p.description}</p>
                    <span className="w-fit rounded-full bg-bloom px-4 py-1.5 text-sm font-bold text-white">
                      {rupiah(p.price)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>

      <footer className="border-t border-mist bg-white/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-ink/80 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Dibuat oleh Naysila Fanny Rafania, NIM 241011700874</p>
          <p className="sm:text-right">Tugas Cloud Computing, di-deploy di Vercel</p>
        </div>
      </footer>
    </div>
  );
}
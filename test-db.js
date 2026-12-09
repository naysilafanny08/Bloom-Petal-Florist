const { Pool } = require("pg");
const url = new URL(process.env.DATABASE_URL);
url.searchParams.delete("channel_binding");
url.searchParams.delete("sslmode");
new Pool({ connectionString: url.toString(), ssl: true })
  .query("select 1")
  .then(() => console.log("BERHASIL TERHUBUNG"))
  .catch((e) => console.log("GAGAL:", e.code, e.message))
  .finally(() => process.exit());
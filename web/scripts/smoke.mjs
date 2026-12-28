import assert from "node:assert/strict";

// Hanya GET tanpa cookie: aman untuk memeriksa localhost atau deployment.
const target = process.argv[2] ?? "http://127.0.0.1:3102";
const base = new URL(target);
if (!["http:", "https:"].includes(base.protocol) || base.username || base.password || base.search || base.hash || base.pathname !== "/") {
  throw new Error("Gunakan origin website tanpa kredensial, path, atau query.");
}
async function get(path) {
  return fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(20000) });
}
function headers(response) {
  assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
  assert.equal(response.headers.get("x-powered-by"), null);
}

try {
  const root = await get("/");
  assert.equal(root.status, 307);
  assert.equal(new URL(root.headers.get("location"), base).pathname, "/tet");
  // Redirect Next.js tidak membawa header halaman; periksa header di tujuan.
  for (const locale of ["tet", "pt"]) {
    for (const path of ["", "/profil", "/program-studi", "/pendaftaran", "/berita", "/pengumuman", "/kegiatan", "/portal"]) {
      const response = await get(`/${locale}${path}`);
      assert.equal(response.status, 200, `${locale}${path}`);
      headers(response);
      const html = await response.text();
      assert.ok(html.includes(`lang="${locale}"`));
      assert.ok(html.includes("Prototipe usulan — bukan situs resmi"));
      assert.match(html, /name="robots" content="[^"]*noindex/);
    }
    const login = await get(`/${locale}/admin/login`);
    headers(login);
    assert.match(login.headers.get("cache-control") ?? "", /no-store/);
    assert.equal(login.status, 200);
    assert.ok((await login.text()).includes('type="password"'));
    for (const path of ["", "/posts/new", "/posts/12345678-1234-1234-1234-123456789abc/edit", "/posts/12345678-1234-1234-1234-123456789abc/delete"]) {
      const response = await get(`/${locale}/admin${path}`);
      headers(response);
      assert.match(response.headers.get("cache-control") ?? "", /no-store/);
      const html = await response.text();
      // PPR dapat mengirim redirect di HTML setelah streaming dimulai.
      assert.ok((response.headers.get("location") ?? html).includes(`/${locale}/admin/login`));
      assert.ok(!html.includes('name="title"'));
      assert.ok(!html.includes('name="confirm"'));
    }
    console.log(`${locale}: halaman publik dan akses admin tanpa sesi PASS`);
  }
  const missing = await get("/tet/halaman-tidak-ada");
  assert.equal(missing.status, 404);
  headers(missing);
  assert.ok((await missing.text()).includes("Prototipe usulan — bukan situs resmi"));
  const robots = await get("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Disallow: \/(?:\s|$)/);
  console.log("Redirect, 404, robots.txt dan header keamanan PASS");
} catch (error) {
  console.error("Smoke check gagal:", error.message);
  process.exitCode = 1;
}

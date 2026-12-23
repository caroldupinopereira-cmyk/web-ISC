import assert from "node:assert/strict";
import { test } from "node:test";
import { readConfig, fetchPosts } from "../src/lib/posts-api.ts";

const config = { url: "https://test-project.supabase.co", key: "sb_publishable_test" };
const row = { slug: "sample-post", title: "Example", summary: "Example summary", body: "First paragraph\n\nSecond paragraph",
  published_at: "2020-01-01T00:00:00Z", status: "published", locale: "tet", kind: "news" };
const respond = (data) => async () => Response.json(data);

test("demo requires both settings to be empty; incomplete settings fail", () => {
  assert.equal(readConfig("", ""), null);
  assert.throws(() => readConfig(config.url, ""));
  assert.throws(() => readConfig("", config.key));
  assert.deepEqual(readConfig(config.url, config.key), config);
});

test("only a hosted HTTPS Supabase origin and publishable key are accepted", () => {
  for (const url of ["http://test-project.supabase.co", "https://evil.example", "https://test-project.supabase.co.evil.example", "https://user:pass@test-project.supabase.co", "https://test-project.supabase.co/rest/v1", "https://test-project.supabase.co?x=1"]) {
    assert.throws(() => readConfig(url, config.key));
  }
  for (const key of ["sb_secret_example", "legacy-service-role", "sb_publishable_"]) assert.throws(() => readConfig(config.url, key));
});

test("public reads filter locale, kind, publication and date and never send a bearer key", async () => {
  for (const [collection, kind] of [["news", "news"], ["announcements", "announcement"], ["activities", "activity"]]) {
    const posts = await fetchPosts(config, "tet", collection, undefined, async (url, options) => {
      assert.equal(url.origin, config.url);
      assert.equal(url.pathname, "/rest/v1/posts");
      for (const [name, value] of [["locale", "eq.tet"], ["kind", `eq.${kind}`], ["status", "eq.published"], ["limit", "50"]]) assert.equal(url.searchParams.get(name), value);
      assert.ok(url.searchParams.get("published_at").startsWith("lte."));
      assert.equal(options.headers.apikey, config.key);
      assert.equal(options.headers.Authorization, undefined);
      assert.equal(options.redirect, "error"); assert.equal(options.cache, "no-store");
      return Response.json([{ ...row, kind }]);
    });
    assert.deepEqual(posts[0].body, ["First paragraph", "Second paragraph"]);
  }
});

test("invalid slugs never reach the API; details request one matching row", async () => {
  assert.deepEqual(await fetchPosts(config, "tet", "news", "bad,slug", () => { throw new Error("must not fetch"); }), []);
  await fetchPosts(config, "tet", "news", row.slug, async (url) => {
    assert.equal(url.searchParams.get("slug"), "eq.sample-post");
    assert.equal(url.searchParams.get("limit"), "1");
    return Response.json([row]);
  });
});

test("empty database stays empty instead of substituting demo content", async () => {
  assert.deepEqual(await fetchPosts(config, "tet", "news", undefined, respond([])), []);
});

test("drafts, future dates, wrong languages and malformed content are rejected", async () => {
  for (const change of [{ status: "draft" }, { published_at: "2999-01-01T00:00:00Z" }, { published_at: "invalid" }, { locale: "pt" }, { kind: "activity" }, { title: " " }, { body: {} }, { slug: "../private" }]) {
    await assert.rejects(() => fetchPosts(config, "tet", "news", undefined, respond([{ ...row, ...change }])));
  }
  await assert.rejects(() => fetchPosts(config, "tet", "news", undefined, respond({ error: "bad" })));
});

test("HTTP and transport failures remain errors", async () => {
  await assert.rejects(() => fetchPosts(config, "tet", "news", undefined, async () => new Response("private diagnostic", { status: 401 })), { message: "Content request failed" });
  await assert.rejects(() => fetchPosts(config, "tet", "news", undefined, async () => { throw new Error("offline"); }));
});

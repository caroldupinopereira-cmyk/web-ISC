import assert from "node:assert/strict";
import { test } from "node:test";
import { readPostValues, validatePost, postVersion, isPostId } from "../src/lib/post-input.ts";

const valid = { locale: "tet", kind: "news", slug: "example-post", title: "Example title", summary: "Example summary", body: "Example body", status: "draft", version: "1" };

test("editor accepts only supported languages, types and statuses", () => {
  assert.ok(validatePost(valid));
  for (const change of [{ locale: "id" }, { kind: "activity" }, { kind: "admin" }, { status: "scheduled" }]) assert.equal(validatePost({ ...valid, ...change }), null);
  assert.ok(validatePost({ ...valid, locale: "pt", kind: "announcement", status: "published" }));
});
test("editor enforces text limits and rejects blank or NUL text", () => {
  for (const [field, max] of [["title", 200], ["summary", 500], ["body", 50000]]) {
    assert.ok(validatePost({ ...valid, [field]: "x".repeat(max) }));
    assert.equal(validatePost({ ...valid, [field]: "x".repeat(max + 1) }), null);
    assert.equal(validatePost({ ...valid, [field]: " \n " }), null);
    assert.equal(validatePost({ ...valid, [field]: "bad\0text" }), null);
  }
});
test("slugs cannot contain path traversal, query filters or markup", () => {
  for (const slug of ["../admin", "x,y", "hello world", "UPPER", "a--b", "a/other", "<script>", "a".repeat(121)]) assert.equal(validatePost({ ...valid, slug }), null);
});
test("oversized Unicode is not silently truncated into a valid body", () => {
  const form = new FormData();
  for (const [key, value] of Object.entries(valid)) form.set(key, value);
  form.set("body", "😀".repeat(50000));
  assert.equal(validatePost(readPostValues(form)).body, "😀".repeat(50000));
  form.set("body", "😀".repeat(50001));
  assert.equal(validatePost(readPostValues(form)), null);
});
test("form ignores extra fields and does not accept file values", () => {
  const form = new FormData();
  for (const [key, value] of Object.entries(valid)) form.set(key, value);
  form.set("user_id", "attacker"); form.set("created_at", "1900-01-01");
  const payload = validatePost(readPostValues(form));
  assert.equal(payload.user_id, undefined); assert.equal(payload.version, undefined); assert.equal(payload.created_at, undefined);
  form.set("title", new Blob(["file"]), "title.txt");
  assert.equal(validatePost(readPostValues(form)), null);
});
test("identity and version inputs reject malformed IDs or nonpositive versions", () => {
  assert.ok(isPostId("12345678-1234-1234-1234-123456789abc"));
  assert.equal(isPostId("1.or.id.not.null"), false);
  for (const version of ["0", "-1", "1.1", "1e2", "01", "2147483647", "x"]) assert.equal(postVersion(version), null);
  assert.equal(postVersion("12"), 12);
});

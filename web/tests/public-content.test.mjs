import assert from "node:assert/strict";
import { test } from "node:test";
import { selectPublicContent } from "../src/lib/public-content.ts";

const example = { slug: "shared-slug", title: "Stitch example" };
const published = { slug: "shared-slug", title: "Published database version" };

test("configured database content never merges with Stitch examples", () => {
  assert.deepEqual(selectPublicContent("supabase", [published], [example]), [published]);
});

test("deleted or unpublished database content cannot reappear as a local example", () => {
  assert.deepEqual(selectPublicContent("supabase", [], [example]), []);
});

test("transport failures show neither cached rows nor local examples", () => {
  assert.deepEqual(selectPublicContent("error", [published], [example]), []);
});

test("explicit demo source uses only Stitch examples", () => {
  assert.deepEqual(selectPublicContent("demo", [published], [example]), [example]);
});

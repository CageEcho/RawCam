import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as cases from "../lib/cases.ts";
import { STEP_ORDER } from "../lib/steps.ts";
import { evaluateCulture } from "../lib/rules.ts";
import { mapProductUpload, resolveCase } from "../lib/resolve.ts";
import { injectXmp } from "../lib/xmp.ts";

test("downloads drop camera EXIF and record algorithmic source", () => {
  const original = readFileSync("public/fixtures/us-bedroom/product.jpg");
  const payload = Buffer.from("Exif\0\0GPSLatitudeFAKE", "latin1");
  const length = payload.length + 2;
  const app1 = Buffer.concat([
    Buffer.from([0xff, 0xe1, (length >> 8) & 0xff, length & 0xff]),
    payload,
  ]);
  const withExif = Buffer.concat([original.subarray(0, 2), app1, original.subarray(2)]);
  const out = Buffer.from(
    injectXmp(new Uint8Array(withExif), {
      description: "AI-generated RawCam demo image, not a photograph.",
    }),
  );
  const text = out.toString("latin1");
  assert.equal(out[0], 0xff);
  assert.equal(out[1], 0xd8);
  assert.equal(out[out.length - 2], 0xff);
  assert.equal(out[out.length - 1], 0xd9);
  assert.match(text, /trainedAlgorithmicMedia/);
  assert.equal(text.includes("Exif\0\0"), false);
  assert.equal(text.includes("GPSLatitudeFAKE"), false);
});

test("case routing and culture rules stay preset", () => {
  assert.equal(resolveCase({ productId: "rabbit", market: "us", scene: "bedroom", ownPhoto: false }).caseId, "us-bedroom");
  assert.equal(resolveCase({ productId: "rabbit", market: "us", scene: "outdoor", ownPhoto: false }).caseId, "us-yard");
  assert.equal(resolveCase({ productId: "cat", market: "jp", scene: "desk", ownPhoto: false }).caseId, "jp-desk");
  assert.equal(resolveCase({ productId: "puff", market: "me", scene: "living", ownPhoto: false }).caseId, "me-living");
  assert.equal(resolveCase({ productId: "cat", market: "jp", scene: "desk", ownPhoto: true }).caseId, "own-room");
  assert.equal(resolveCase({ productId: "rabbit", market: "br", scene: "bedroom", ownPhoto: false }).gap, "br");

  const blocked = evaluateCulture("me", ["alcohol"]);
  assert.equal(blocked.alcoholIntercepted, true);
  assert.equal(blocked.finalLevel, "low");
  assert.ok(blocked.sources.some((item) => item.url.includes("86762955")));
  assert.equal(evaluateCulture("us", ["alcohol"]).alcoholIntercepted, false);

  const unknown = mapProductUpload([new File([new Uint8Array([1, 2, 3])], "snapshot.jpg")]);
  assert.equal(unknown.productId, "rabbit");
  assert.match(unknown.note, /不会上传/);
  assert.equal(mapProductUpload([new File([new Uint8Array([1])], "沙团.jpg")]).productId, "puff");
  assert.equal(mapProductUpload([new File([], "rawcam_cat_02.jpg")]).productId, "cat");
  assert.equal(mapProductUpload([new File([], "vacation.jpg")]).productId, "rabbit");
});

test("studio presets connect visible sources, local photos, and selected channel crops", () => {
  const { STUDIO_CASES, resolveStudioImage, selectedStudioPreviews, visibleStudioHotspots } = cases;
  for (const id of ["us-bedroom", "jp-desk", "me-living"] as const) {
    const fixture = STUDIO_CASES[id];
    assert.equal(fixture.hasProfile, true);
    assert.equal(new Set(fixture.sources.map((source) => source.url)).size, 3);
    const assets = [fixture.images.base, fixture.images.aiStereotype];
    if (id !== "jp-desk") assets.push(STUDIO_CASES[id].images.blockedDraft ?? "");
    for (const src of assets) {
      assert.ok(src.startsWith("/fixtures/"));
      assert.ok(readFileSync(`public${src}`).length);
    }
    assert.deepEqual(fixture.previews.map(({ aspectRatio }) => aspectRatio), ["9/16", "2/3", "1/1"]);
    assert.deepEqual(selectedStudioPreviews(fixture, ["meta", "tiktok"]).map(({ platform }) => platform), ["tiktok", "meta"]);
    assert.deepEqual(selectedStudioPreviews(fixture, []), []);
    assert.ok(fixture.hotspots.length >= 2 && fixture.hotspots.length <= 3);
    assert.deepEqual(visibleStudioHotspots(fixture.hotspots, 100), []);
    assert.deepEqual(visibleStudioHotspots(fixture.hotspots, 60), fixture.hotspots.filter((spot) => spot.x > 60));
    for (const spot of fixture.hotspots) {
      assert.ok(spot.x > 0 && spot.x < 100 && spot.y > 0 && spot.y < 100);
      assert.ok(fixture.sources.some((source) => source.url === spot.sourceUrl && source.excerpt === spot.excerpt));
    }
  }
  const bedroom = STUDIO_CASES["us-bedroom"];
  assert.deepEqual(resolveStudioImage(bedroom, "handheld"), { src: bedroom.images.base, fallback: true });
  assert.deepEqual(resolveStudioImage({
    ...bedroom, images: { ...bedroom.images, byModel: { handheld: "/fixtures/example-handheld.jpg" } },
  }, "handheld"), { src: "/fixtures/example-handheld.jpg", fallback: false });
  assert.equal(STUDIO_CASES["br-gap"].hasProfile, false);
  assert.equal(STUDIO_CASES["br-gap"].waitingSellersCount, 14);
  assert.deepEqual(STUDIO_CASES["br-gap"].previews, []);
});

test("the studio pipeline holds checkpoints and fits within eight to ten seconds", () => {
  const duration = STEP_ORDER.reduce((total, step) => total + step.ms, 0);
  assert.ok(duration >= 8000 && duration <= 10000, `scheduled ${duration} ms`);
  assert.ok(STEP_ORDER.find((step) => step.key === "culture").ms >= 1500);
  assert.ok(STEP_ORDER.find((step) => step.key === "fidelity").ms >= 1500);
});


test("preset shots and reference photos exist on disk", async () => {
  const { existsSync } = await import("node:fs");
  const presets = await import("../lib/presets.ts");
  for (const product of Object.values(presets.PRESET_PRODUCTS)) {
    assert.ok(existsSync(`public${product.thumbnail}`), `${product.id} thumbnail`);
  }
  for (const reference of Object.values(presets.REFERENCE_PHOTOS)) {
    assert.ok(existsSync(`public${reference.photo}`), `${reference.id} photo`);
    assert.ok(presets.MARKET_REFERENCES[reference.market].includes(reference.id));
  }
  for (const [key, shot] of Object.entries(presets.PRESET_SHOTS)) {
    assert.ok(existsSync(`public${shot.rough}`), `${key} rough`);
    assert.ok(existsSync(`public${shot.polished}`), `${key} polished`);
  }
});

test("public assets are world-readable so the static server can serve them", async () => {
  const { readdirSync, statSync } = await import("node:fs");
  const { join } = await import("node:path");
  const walk = (dir: string): string[] => readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]);
  const unreadable = walk("public").filter((file) => (statSync(file).mode & 0o004) === 0);
  assert.deepEqual(unreadable, []);
});

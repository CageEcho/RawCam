import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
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
});

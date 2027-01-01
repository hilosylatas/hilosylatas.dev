import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const site = new URL("../site/", import.meta.url);
const read = (name: string) => readFileSync(new URL(name, site));
const html = read("index.html").toString();

const links = [...html.matchAll(/\s(?:href|src|srcset)="([^"]*)"/g)].map(
  ([, link = ""]) => link,
);

test("every link opens a file in site/ or an HTTPS address", () => {
  assert.ok(links.length > 0);
  for (const link of links) {
    if (link.startsWith("https://")) continue;
    assert.match(link, /^\/[\w.-]+$/);
    assert.ok(existsSync(new URL(`.${link}`, site)), `${link} is missing`);
  }
});

test("the page uses every file in site/", () => {
  const used = links.filter((link) => link.startsWith("/"));
  const files = readdirSync(site).filter((name) => name !== "index.html");
  assert.deepEqual([...new Set(used)].sort(), files.map((f) => `/${f}`).sort());
});

test("the page runs no scripts and loads nothing from other sites", () => {
  assert.doesNotMatch(html, /<script|<iframe|<form|\son\w+=|javascript:/i);
  const policy = html.match(/"content-security-policy" content="([^"]*)"/)?.[1];
  assert.equal(
    policy,
    "default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'",
  );
  assert.doesNotMatch(read("style.css").toString(), /@import|url\(/i);
});

// Claude gets the icon from Google, and asks for 64px.
test("the icons have the sizes that the page says", () => {
  const ico = read("favicon.ico");
  assert.equal(ico.readUInt32LE(0), 0x00010000);
  const sizes = Array.from({ length: ico.readUInt16LE(4) }, (_, i) => {
    const entry = 6 + i * 16;
    const image = ico.subarray(ico.readUInt32LE(entry + 12));
    const size = pngSize(image);
    assert.deepEqual(size, [ico[entry], ico[entry + 1]]);
    return size.join("x");
  });
  assert.deepEqual(sizes, ["16x16", "32x32", "48x48", "64x64"]);
  assert.ok(html.includes(`sizes="${sizes.join(" ")}"`));
  assert.deepEqual(pngSize(read("icon-192.png")), [192, 192]);
});

function pngSize(png: Buffer) {
  assert.equal(png.toString("latin1", 0, 8), "\x89PNG\r\n\x1a\n");
  return [png.readUInt32BE(16), png.readUInt32BE(20)];
}

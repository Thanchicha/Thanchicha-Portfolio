// Post-build fix for the static export (runs as `postbuild`).
//
// Next's client requests segment-prefetch files as flat names, e.g.
//   /about/__next.about.__PAGE__.txt
// (see convertSegmentPathToStaticExportFilename in next/dist/shared/lib/segment-cache),
// but this Next version writes them into nested folders:
//   /about/__next.about/__PAGE__.txt
// On a static host the flat URL 404s, which logs console errors on every client
// navigation prefetch. This copies each nested file to the flat name the client asks for.

import { cp, readdir, stat } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));

async function filesUnder(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...(await filesUnder(p)));
    else result.push(p);
  }
  return result;
}

async function walk(dir) {
  let copied = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const p = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const file of await filesUnder(p)) {
        const flat = `${entry.name}.${relative(p, file).split(sep).join(".")}`;
        await cp(file, join(dir, flat));
        copied++;
      }
    } else if (entry.name !== "_next") {
      copied += await walk(p);
    }
  }
  return copied;
}

const exists = await stat(OUT).then(() => true, () => false);
if (!exists) {
  console.error(`flatten-segment-files: ${OUT} not found (run next build first)`);
  process.exit(1);
}
const n = await walk(OUT);
console.log(`flatten-segment-files: wrote ${n} flat segment file(s)`);

// NusaData — entrypoint. Copies app/ and screenshots/ into the output
// directory and writes dossier.json with buildDossier from the kit's
// vendored library. Standard library only; deterministic: the same
// repository always produces the same output bytes.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

function copyTree(fromDir, toDir) {
  if (!existsSync(fromDir)) return;
  mkdirSync(toDir, { recursive: true });
  cpSync(fromDir, toDir, { recursive: true });
}

// Fresh output on every run, so two runs of the same repository agree.
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

copyTree(join(ROOT, "app"), join(OUT, "app"));
copyTree(join(ROOT, "screenshots"), join(OUT, "screenshots"));

const dossier = buildDossier(OUT, CAPS);
writeFileSync(join(OUT, "dossier.json"), dossier);
console.log("wrote " + join(OUT, "dossier.json") + " (" + dossier.length + " bytes)");

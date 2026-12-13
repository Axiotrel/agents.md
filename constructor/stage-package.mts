// Autor: JeanCarloEM.com · https://jeancarloem.com
// Repositório: https://github.com/Axiotrel/agents.md
// Licença: MPL-2.0 · https://www.mozilla.org/MPL/2.0/
// Uso, cópia, modificação e distribuição conforme a MPL-2.0. Fornecido sem garantias.
// RCF §27 · Verificação do pacote antes de adotar a nova governança no construtor.

import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, realpathSync } from "node:fs";
import { dirname, join } from "node:path";
import boundary from "../.ia.rules/core/runtime/scripts/repository-boundary.js";

const root = realpathSync(".");
const current = boundary.resolveRepositoryBoundary(root);
const cache = boundary.assertRepositoryTarget(current, ".ia.rules/cache");
mkdirSync(cache, { recursive: true });
const staging = mkdtempSync(join(cache, "npm-release-"));
const manifest = JSON.parse(readFileSync(join(root, "dist/.ia.rules/release-manifest.json"), "utf8"));
for (const entry of manifest.files) {
  if (entry.condition === "legacy-update-bridge" || entry.path === "package.json") continue;
  const dest = boundary.assertRepositoryTarget(current, join(staging, entry.path));
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(root, "dist", entry.path), dest);
}
for (const file of ["package.json", "LICENSE", "README.md"]) copyFileSync(join(root, file), join(staging, file));
console.log(staging);

// Autor: JeanCarloEM.com · https://jeancarloem.com
// Repositório: https://github.com/Axiotrel/governance
// Licença: MPL-2.0 · https://www.mozilla.org/MPL/2.0/
// Uso, cópia, modificação e distribuição conforme a MPL-2.0. Fornecido sem garantias.
// RCF §28.2 · Ensaio e montagem da release de produto sem árvore da Norma.

const assert = require("node:assert/strict");
const cp = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const workspace = fs.mkdtempSync(path.join(os.tmpdir(), "release-produto-"));
const root = path.join(workspace, "produto");
const remote = path.join(workspace, "origem.git");
const version = "2.1.0";
const entry = ".ia.rules/scenarios/release/scripts/release-publish-resume.js";
const manifest = path.join(root, "package.json");
const product = "dist/releases/v" + version;

/** Executa somente a fixture e um remoto Git descartável, sem autenticação ou rede. */
function run(cmd, args, failure = null) {
  const result = cp.spawnSync(cmd, args, { cwd: root, encoding: "utf8", windowsHide: true, timeout: 90000 });
  const output = result.stdout + result.stderr;
  if (failure) {
    assert.notEqual(result.status, 0);
    assert.match(output, failure);
  } else assert.equal(result.status, 0, output);
  return result.stdout.trim();
}

/** Cria a árvore de destino somente dentro do consumidor de teste. */
function write(name, data) {
  const target = path.join(root, name);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data);
}

try {
  fs.cpSync(path.join(__dirname, "../dist"), root, { recursive: true });
  const pkg = JSON.parse(fs.readFileSync(manifest));
  pkg.version = "2.0.0";
  write("package.json", JSON.stringify(pkg));
  write(".gitignore", "out/\n.ia.rules/cache/\n");
  write("RCF.md", "# Produto\n");
  write("README.md", "# Produto\n");
  write("out/app.bin", Buffer.from([0, 1, 255]));
  write("out/manual.txt", "Produto");
  write(".ia.rules/hooks/release.js", 'exports.prepare = () => { require("fs").appendFileSync("out/preparos","1") };');
  write(".github/workflows/release.yml", [
    "steps:", "  - run: node .ia.rules/core/runtime/scripts/repo-tools.js agent:release 2.1.0",
    "  - run: gh release create v2.1.0", "  - run: node .ia.rules/scenarios/release/scripts/release-hooks.js published 2.1.0",
  ].join("\n"));
  run("git", ["init", "-b", "dev"]);
  run("git", ["config", "user.name", "Teste"]);
  run("git", ["config", "user.email", "test@example.invalid"]);
  run("git", ["config", "core.autocrlf", "false"]);
  run("git", ["init", "--bare", remote]);
  run("git", ["remote", "add", "origin", remote]);
  run("git", ["add", "."]);
  run("git", ["commit", "-m", "produto"]);
  const before = run("git", ["rev-parse", "HEAD"]);
  run(process.execPath, [entry, version, "--no-watch"], /RELEASE_PRODUTO_AUSENTE/u);
  assert.equal(run("git", ["rev-parse", "HEAD"]), before);
  assert.equal(run("git", ["ls-remote", "origin"]), "");
  const policy = require(path.join(root, ".ia.rules/core/runtime/scripts/release-trigger-policy"));
  const assets = [{ source: "out/app.bin", name: "produto-v{version}.bin" }, { source: "out/manual.txt", name: "manual.txt" }];
  for (const bad of [{ source: "../app", name: "app" }, { source: "out/ausente", name: "app" },
    { source: "out/manual.txt", name: "release-note.txt" }, { source: "out/manual.txt", name: "PRODUTO-v2.1.0.bin" }]) {
    assert.throws(() => policy.productPlan(root, version, { assets: [assets[0], bad] }), /RELEASE_PRODUTO/u);
  }
  pkg.agentsGovernance.release = { assets };
  write("package.json", JSON.stringify(pkg));
  run("git", ["commit", "-am", "declara entrega"]);
  const head = run("git", ["rev-parse", "HEAD"]);
  const dry = JSON.parse(run(process.execPath, [entry, version, "--dry-run"]));
  assert.equal(dry.selection.profile, "consumer");
  assert.equal(dry.selection.files[0].name, "produto-v2.1.0.bin");
  assert.equal(run("git", ["rev-parse", "HEAD"]), head);
  assert.equal(run("git", ["status", "--porcelain"]), "");
  assert.ok(!fs.existsSync(path.join(root, "out/preparos")) && !fs.existsSync(path.join(root, product)));
  const sent = JSON.parse(run(process.execPath, [entry, version, "--no-watch"]));
  assert.equal(run("git", ["rev-parse", "origin/dev"]), sent.triggerCommit);
  const ready = policy.productPlan(root, version, { assets });
  const uploaded = ready.metadata.assets.map(a => ({ ...a, state: "uploaded", digest: "sha256:" + a.sha256 }));
  assert.deepEqual(uploaded.map(a => a.name), ["produto-v2.1.0.bin", "manual.txt", "release-note.txt", "documentation-v2.1.0.pkzip"]);
  policy.assertProductAssets(ready.metadata, uploaded);
  assert.throws(() => policy.assertProductAssets(ready.metadata, uploaded.slice(1)), /INCOMPLETOS/u);
  assert.throws(() => policy.assertProductAssets(ready.metadata, uploaded.map(a => ({ ...a, digest: "outro" }))), /DIVERGENTE/u);
  const resumed = JSON.parse(run(process.execPath, [entry, version, "--no-watch"]));
  assert.equal(resumed.triggerCommit, sent.triggerCommit);
  assert.equal(fs.readFileSync(path.join(root, "out/preparos"), "utf8"), "1");
  write(product + "/manual.txt", "Adulterado");
  assert.throws(() => policy.productPlan(root, version, { assets }), /DIVERGENTE/u);
  console.log("PRODUCT_RELEASE_OK");
} finally {
  fs.rmSync(workspace, { recursive: true, force: true });
}

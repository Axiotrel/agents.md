// Autor: JeanCarloEM.com · https://jeancarloem.com
// Repositório: https://github.com/Axiotrel/governance
// Licença: MPL-2.0 · https://www.mozilla.org/MPL/2.0/
// Uso, cópia, modificação e distribuição conforme a MPL-2.0. Fornecido sem garantias.
// RCF §28.2.1 · Entrega em duas fases com Git real e provedor simulado.

const assert = require("node:assert/strict");
const cp = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const workspace = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "release-ci-"));
const root = path.join(workspace, "consumer");
const version = "2.1.0";
const runtime = ".ia.rules/core/runtime/scripts/";
const entry = ".ia.rules/scenarios/release/scripts/release-publish-resume.js";
const workflow = ".github/workflows/release.yml";
const yaml = [
  "jobs:", "  deliver:", "    runs-on: ubuntu-latest", "    steps:", "      - run: |",
  '          node .ia.rules/core/runtime/scripts/repo-tools.js agent:release "$VERSION"',
  '          node .ia.rules/scenarios/release/scripts/release-hooks.js publisher "$VERSION"',
  '          node .ia.rules/scenarios/release/scripts/release-hooks.js published "$VERSION"',
].join("\n");

/** Grava somente na fixture temporária. */
function write(name, content) {
  fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
  fs.writeFileSync(path.join(root, name), content);
}

/** Executa a CLI real com ambiente isolado do provedor do construtor. */
function run(program, args, failure, extra = {}) {
  const result = cp.spawnSync(program, args, { cwd: root, windowsHide: true, encoding: "utf8", timeout: 240000,
    env: { ...process.env, GITHUB_ACTIONS: "", GITHUB_SHA: "", ...extra } });
  if (result.error) throw result.error;
  if (failure) {
    assert.notEqual(result.status, 0);
    assert.match(result.stdout + result.stderr, failure);
  } else assert.equal(result.status, 0, result.stdout + result.stderr);
  return result.stdout.trim();
}

try {
  fs.cpSync(path.join(__dirname, "../dist"), root, { recursive: true });
  const git = (...args) => run("git", args);
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json")));
  const upstream = Buffer.from(JSON.stringify(pkg));
  pkg.version = "2.0.0";
  const release = pkg.agentsGovernance.release = {
    assembly: true, versionFiles: ["package.json", "Cargo.toml", "pyproject.toml", "plugin.json"],
    assets: ["app.tgz", "index.json"].map(name => ({ name, source: ".ia.rules/cache/assembly/{commit}/" + name })),
    ciAssets: Array.from({ length: 41 }, (_, i) => ({ name: "file-" + i, source: ".runtime/qualified/os" + (i % 6) + "/file-" + i })),
    publisher: "scripts/deliver.cjs",
  };
  const update = require(path.join(root, runtime, "update-agents")).mergePackageManifest;
  const once = update(Buffer.from(JSON.stringify(pkg)), upstream);
  assert.deepEqual(JSON.parse(update(once, upstream)).agentsGovernance.release, release);
  write("package.json", JSON.stringify(pkg));
  write("Cargo.toml", 'version = "2.0.0"');
  write("pyproject.toml", 'version = "2.0.0"');
  write("plugin.json", '{"version":"2.0.0"}');
  write(".gitignore", ".ia.rules/cache/\n.runtime/\n");
  write("RCF.md", "# Teste\n");
  write("README.md", "# Teste\n");
  write(workflow, yaml);
  write(release.publisher, "require('fs').copyFileSync(process.argv[2], '.runtime/result.json')");
  write(".ia.rules/hooks/release.js", [
    "const fs = require('fs'), cp = require('child_process'), crypto = require('crypto');",
    "const files = require('../../package.json').agentsGovernance.release.versionFiles;",
    "const bytes = (file, version) => fs.readFileSync(file,'utf8').replace('2.0.0',version);",
    "exports.projectVersion = ({payload}) => ({files: process.env.FIXTURE_PARTIAL ? [] : files.map(path => ({path,sha256:crypto.createHash('sha256').update(bytes(path,payload.version)).digest('hex')}))});",
    "exports.prepareVersion = ({payload}) => {",
    "  for(const f of files) fs.writeFileSync(f,bytes(f,payload.version));",
    "  cp.execFileSync('git',['commit','-am','chore: prepara release v'+payload.version]);",
    "};",
    "exports.assemble = ({payload:p}) => {",
    "  if(!p.notes || !fs.existsSync(p.documentation.asset)) throw Error('documentos');",
    "  fs.mkdirSync('.ia.rules/cache/assembly/'+p.commit,{recursive:true});",
    "  for(const f of p.plan.files) fs.writeFileSync(f.source,JSON.stringify({notes:p.notes,sha256:p.documentation.sha256}));",
    "  fs.appendFileSync('.ia.rules/cache/count','1');",
    "};",
  ].join("\n"));
  git("init", "-b", "dev");
  git("config", "user.name", "Teste");
  git("config", "user.email", "test@example.invalid");
  git("config", "core.autocrlf", "false");
  git("init", "--bare", "../origin.git");
  git("remote", "add", "origin", "../origin.git");
  git("add", ".");
  git("commit", "-m", "produto");
  const before = git("rev-parse", "HEAD");
  const policy = require(path.join(root, runtime, "release-trigger-policy"));
  const lifecycle = require(path.join(root, runtime, "shared-lifecycle"));
  for (const source of ["../x", ".runtime/qualified/../secret", ".ia.rules/cache/x", ".git/config"]) {
    assert.throws(() => policy.productPlan(root, version, { ...release, ciAssets: [{ name: "n", source }] }), /ORIGEM_INVALIDA/u);
  }
  for (const bad of [yaml.replace("publisher", "published"), yaml.replace("publisher", "publisher || true"),
    yaml + "\n          gh release create v2", yaml + "\n          node scripts/deliver.cjs"]) {
    write(workflow, bad);
    assert.throws(() => lifecycle.verifyLifecycle(root, "release"), /ROTA_OFICIAL_INVALIDA/u);
  }
  write(workflow, yaml);
  const dry = JSON.parse(run(process.execPath, [entry, version, "--dry-run"]));
  assert.equal(dry.selection.ciAssets.length, 41);
  assert.equal(git("rev-parse", "HEAD"), before);
  assert.equal(git("ls-remote", "origin"), "");
  assert.ok(!fs.existsSync(path.join(root, ".ia.rules/cache/count")));
  run(process.execPath, [entry, version, "--no-watch"], /RELEASE_PROJECAO_INVALIDA/u, { FIXTURE_PARTIAL: "1" });
  assert.equal(git("rev-parse", "HEAD"), before);
  assert.equal(git("ls-remote", "origin"), "");
  const sent = JSON.parse(run(process.execPath, [entry, version, "--no-watch"]));
  const trigger = sent.triggerCommit;
  assert.equal(git("rev-parse", "origin/dev"), trigger);
  assert.equal(JSON.parse(run(process.execPath, [entry, version, "--no-watch"])).triggerCommit, trigger);
  const env = { GITHUB_ACTIONS: "true", GITHUB_SHA: trigger };
  const args = [runtime + "repo-tools.js", "agent:release", version];
  git("tag", "v" + version, before);
  run(process.execPath, args, /VERSAO_JA_PUBLICADA/u, env);
  git("tag", "-f", "v" + version, trigger);
  run(process.execPath, args, null, env);
  assert.equal(fs.readFileSync(path.join(root, ".ia.rules/cache/count"), "utf8"), "1");
  const delivery = policy.productPlan(root, version, release);
  const { metadata } = delivery;
  const index = JSON.parse(fs.readFileSync(path.join(root, delivery.directory, "index.json")));
  assert.equal(index.sha256, metadata.assets[3].sha256);
  assert.equal(index.notes, fs.readFileSync(path.join(root, delivery.directory, "release-note.txt"), "utf8"));
  const cli = [".ia.rules/scenarios/release/scripts/release-hooks.js", "publisher", version];
  run(process.execPath, cli, /ENOENT|ASSET_CI_INVALIDO/u, env);
  assert.ok(!fs.existsSync(path.join(root, ".runtime/result.json")));
  for (const { name, source } of release.ciAssets) write(source, name);
  // Só o transporte externo é simulado. O publicador local lê o manifesto real.
  write(".runtime/provider.cjs", [
    "const cp = require('child_process'), original = cp.execFileSync;",
    "cp.execFileSync = (program,args,options) => {",
    "  if(program !== 'gh') return original(program,args,options);",
    "  const m = require('./result.json');",
    "  if(args[0]==='api') return m.trigger;",
    "  return JSON.stringify({tagName:'v'+m.version,isDraft:false,isPrerelease:false,body:m.proof,",
    "    assets:m.assets.map(a=>({...a,digest:'sha256:'+a.sha256,state:'uploaded'}))});",
    "};",
  ].join("\n"));
  run(process.execPath, ["-r", "./.runtime/provider.cjs", ...cli], null, env);
  const manifest = JSON.parse(fs.readFileSync(path.join(root, ".runtime/result.json")));
  assert.equal(manifest.assets.length, 45);
  const remote = { tagName: "v" + version, isDraft: false, isPrerelease: false, body: manifest.proof,
    assets: manifest.assets.map(a => ({ name: a.name, size: a.size, state: "uploaded", digest: "sha256:" + a.sha256 })) };
  policy.assertProductProof(metadata, trigger, remote);
  assert.throws(() => policy.assertProductProof(metadata, trigger, { ...remote, body: "" }), /PROVA_DIVERGENTE/u);
  assert.throws(() => policy.assertProductProof(metadata, trigger, { ...remote, isDraft: true }), /CI_INVALIDA/u);
  assert.throws(() => policy.assertProductProof(metadata, trigger, { ...remote, assets: [...remote.assets, remote.assets[0]] }), /INCOMPLETOS/u);
  assert.throws(() => policy.assertProductProof(metadata, before, remote), /PROVA_DIVERGENTE/u);
  assert.throws(() => policy.assertProductProof(metadata, trigger, { ...remote, assets: remote.assets.slice(1) }), /INCOMPLETOS/u);
  remote.assets.at(-1).digest = "sha256:" + "a".repeat(64);
  assert.throws(() => policy.assertProductProof(metadata, trigger, remote), /PROVA_DIVERGENTE/u);
  console.log("PRODUCT_CI_RELEASE_OK");
} finally {
  fs.rmSync(workspace, { recursive: true, force: true });
}

// Autor: JeanCarloEM.com · https://jeancarloem.com
// Repositório: https://github.com/Axiotrel/agents.md
// Licença: MPL-2.0 · https://www.mozilla.org/MPL/2.0/
// Uso, cópia, modificação e distribuição conforme a MPL-2.0. Fornecido sem garantias.
// RCF §13.2.1 · Verificação da governança no consumidor.

const assert = require("assert");
const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const repositoryRoot = path.join(__dirname, "..");
const consumerRoot = fs.mkdtempSync(path.join(os.tmpdir(), "agents-consumer-verify-"));

try {
  fs.cpSync(path.join(repositoryRoot, "dist"), consumerRoot, { recursive: true });
  assert.equal(childProcess.spawnSync("git", ["init"], { cwd: consumerRoot, encoding: "utf8", windowsHide: true }).status, 0);
  const manifestPath = path.join(consumerRoot, "package.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  manifest.name = "consumer-product";
  manifest.scripts.build = "vite build";
  manifest.scripts.check = "eslint . && vitest run";
  manifest.scripts.test = "vitest run";
  manifest.agentsGovernance.productVerifyScript = "check";
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  fs.mkdirSync(path.join(consumerRoot, "src"), { recursive: true });
  fs.writeFileSync(path.join(consumerRoot, "src", "product.js"), "export const product = true;\n");

  fs.rmSync(path.join(consumerRoot, "scripts", ".agents", "autoupdate.ts"));
  fs.rmSync(path.join(consumerRoot, "scripts", ".agents", "autoupdate.js"));
  const verified = childProcess.spawnSync(process.execPath, [path.join(consumerRoot, ".ia.rules", "core", "runtime", "scripts", "repo-tools.js"), "agent:verify"], {
    cwd: consumerRoot,
    encoding: "utf8",
    windowsHide: true,
  });
  assert.equal(verified.status, 0, verified.stderr || verified.stdout);
  assert.match(verified.stdout, /VERIFY_CONSUMER_OK/u);
  assert.match(verified.stdout, /declarado-nao-executado/u);
  assert.doesNotMatch(verified.stdout, /TYPECHECK_OK|VERIFY_OK/u);

  const runtime = path.join(consumerRoot, ".ia.rules", "core", "runtime", "scripts");
  /** Exercita o CLI instalado no consumidor, incluindo os diagnósticos de recusa. */
  const runTool = (command) => childProcess.spawnSync(process.execPath, [path.join(runtime, "repo-tools.js"), command], { cwd: consumerRoot, encoding: "utf8", windowsHide: true });
  assert.equal(runTool("agent:doctor").status, 0);
  // RCF §13.2.1. Um script preservado pelo atualizador só é obrigatório
  // se a finalidade for aplicável. A inspeção nunca importa o código local.
  const hooks = path.join(consumerRoot, ".ia.rules", "hooks");
  const workflows = path.join(consumerRoot, ".github", "workflows");
  const marker = path.join(consumerRoot, "calls.txt");
  fs.mkdirSync(hooks, {recursive:true});
  fs.mkdirSync(workflows, {recursive:true});
  const shared = path.join(runtime, "shared-lifecycle.js");
  /** Exercita o orquestrador distribuído sem publicar na rede. */
  const publish = () => childProcess.spawnSync(process.execPath, [shared, "publish", "sentinela"],
    {cwd:consumerRoot, encoding:"utf8", windowsHide:true});
  /** Preserva a projeção original e troca somente os scripts da instalação de ensaio. */
  const setScripts = delta => fs.writeFileSync(manifestPath, JSON.stringify({
    ...manifest, scripts:{...manifest.scripts, ...delta},
  }));
  /** Cada falha precisa identificar a entrada e apontar a correção antes de qualquer efeito. */
  const blocked = (result, entry) => {
    assert.notEqual(result.status, 0, entry);
    assert.ok((result.stdout + result.stderr).includes("ROTA_OFICIAL_INVALIDA:" + entry), result.stdout + result.stderr);
    assert.match(result.stdout + result.stderr, /Delegue integralmente/u);
    assert.ok(!fs.existsSync(marker), "inspeção disparou um efeito");
  };
  setScripts({publish:"node editor-local.js"});
  assert.equal(runTool("agent:verify").status, 0);
  assert.match(publish().stdout, /PUBLISH_NAO_APLICAVEL/u);

  /** O efeito observável distingue inspeção de execução e comprova a ordem das fases. */
  const hook = (name, result = "{ok:true}") => fs.writeFileSync(path.join(hooks, name + ".js"),
    "module.exports = async ctx => { require('fs').appendFileSync('calls.txt', " +
    JSON.stringify(name + ":") + " + ctx.args[0] + '\\n'); return " + result + "; };");
  hook("publish.pre");
  blocked(publish(), "publish");
  hook("publish");
  hook("publish.post");
  blocked(runTool("agent:verify"), "publish");
  blocked(publish(), "publish");
  for (const [delta, entry] of [
    [{publish:undefined}, "publish"],
    [{publish:"npm run ponte", ponte:"npm run publish"}, "publish"],
    [{publish:"npm run shared:lifecycle:publish -- --dry-run && node publicar.js"}, "publish"],
    [{"shared:lifecycle:publish":"node publicar.js"}, "shared:lifecycle:publish"],
    [{postpublish:"node publicar.js"}, "postpublish"],
    [{enviar:"npm run publish && npm run publish"}, "enviar"],
    [{release:"gh release create v1"}, "release"],
  ]) {
    setScripts(delta);
    blocked(runTool("agent:verify"), entry);
  }
  setScripts({publish:"npm run ponte --", ponte:"npm run shared:lifecycle:publish --"});
  const local = path.join(consumerRoot, ".ia.rules", "config", "agents.local.json");
  fs.writeFileSync(local, JSON.stringify({lifecycle:{entries:{publish:["site:enviar"]}}}));
  blocked(publish(), "site:enviar");
  setScripts({publish:"npm run ponte --", ponte:"npm run shared:lifecycle:publish --", "site:enviar":"npm run publish --"});
  const ci = path.join(workflows, "outro.yml");
  fs.writeFileSync(ci, "steps:\n  - run: npm run ponte && node copia.js\n");
  blocked(runTool("agent:verify"), "outro.yml");
  fs.writeFileSync(ci, "steps:\n  - run: gh release create v1\n");
  blocked(runTool("agent:verify"), "outro.yml");
  fs.writeFileSync(ci, "steps:\n  - run: npm run ponte\n");
  assert.equal(runTool("agent:verify").status, 0);
  assert.ok(!fs.existsSync(marker));
  const published = publish();
  assert.equal(published.status, 0, published.stderr);
  assert.deepEqual(JSON.parse(published.stdout).hooks, ["pre","main","post"]);
  assert.equal(fs.readFileSync(marker, "utf8"), "publish.pre:sentinela\npublish:sentinela\npublish.post:sentinela\n");
  fs.unlinkSync(marker);
  hook("publish.pre", "{status:'failed'}");
  const failed = publish();
  assert.notEqual(failed.status, 0);
  assert.match(failed.stderr, /FALHA_CADEIA_HOOK:publish:pre/u);
  assert.equal(fs.readFileSync(marker, "utf8"), "publish.pre:sentinela\n");
  fs.unlinkSync(marker);
  fs.unlinkSync(local);
  for (const name of ["publish.pre","publish","publish.post"]) fs.unlinkSync(path.join(hooks, name + ".js"));
  fs.unlinkSync(ci);
  // O preflight deve rejeitar desvio antes de alterar versão, disparar hook ou acessar rede.
  const release = path.join(consumerRoot, ".ia.rules", "scenarios", "release", "scripts");
  const releaseWorkflow = path.join(workflows, "release.yml");
  fs.copyFileSync(path.join(repositoryRoot, ".github", "workflows", "release.yml"), releaseWorkflow);
  setScripts({release:"node paralelo.js"});
  blocked(childProcess.spawnSync(process.execPath, [path.join(release, "release-publish-resume.js"), "1.2.3", "--dry-run"],
    {cwd:consumerRoot, encoding:"utf8", windowsHide:true}), "release");
  assert.ok(!fs.existsSync(path.join(consumerRoot, "release")));
  setScripts({});
  assert.equal(runTool("agent:verify").status, 0);
  fs.writeFileSync(releaseWorkflow, "steps:\n  - run: gh release create v1\n");
  blocked(runTool("agent:verify"), "release.yml");
  fs.unlinkSync(releaseWorkflow);
  // Uma falha estruturada de release também deve chegar ao chamador.
  const releaseHook = path.join(hooks, "release.js");
  fs.writeFileSync(releaseHook, "exports.prepare = () => ({ok:false});");
  assert.throws(() => require(path.join(release, "release-hooks.js")).runReleaseHook("prepare", {}), /FALHA_CADEIA_HOOK/u);
  fs.unlinkSync(releaseHook);

  const authority = path.join(consumerRoot, ".ia.rules", "core", "authority.md");
  fs.copyFileSync(authority, authority + ".fixture");
  fs.unlinkSync(authority);
  assert.notEqual(runTool("agent:doctor").status, 0);

  const invalid = childProcess.spawnSync(process.execPath, [path.join(consumerRoot, ".ia.rules", "core", "runtime", "scripts", "repo-tools.js"), "agent:verify"], {
    cwd: consumerRoot,
    encoding: "utf8",
    windowsHide: true,
  });
  assert.notEqual(invalid.status, 0);
  assert.match(`${invalid.stdout}\n${invalid.stderr}`, /ARQUIVO_INSTALADO_AUSENTE|GOVERNANCA_INSTALADA/u);
  // A fixture substitui o transporte; despacho e verificação pós-reparo usam o runtime distribuído.
  fs.writeFileSync(path.join(runtime, "autoupdate.js"), 'const fs=require("fs"); if(!process.argv.includes("--force")) process.exit(2);fs.copyFileSync(".ia.rules/core/authority.md.fixture",".ia.rules/core/authority.md");');
  const repaired = runTool("agent:repair");
  assert.equal(repaired.status, 0, repaired.stdout + repaired.stderr);
  assert.equal(runTool("agent:verify").status, 0);
} finally {
  fs.rmSync(consumerRoot, { force: true, recursive: true });
}

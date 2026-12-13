// Autor: JeanCarloEM.com · https://jeancarloem.com
// Repositório: https://github.com/Axiotrel/agents.md
// Licença: MPL-2.0 · https://www.mozilla.org/MPL/2.0/
// Uso, cópia, modificação e distribuição conforme a MPL-2.0. Fornecido sem garantias.

const assert = require("node:assert/strict");
const cp = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const portal = require("../dist/.ia.rules/scenarios/content-publication/scripts/documentation-portal");
const { documentPage, localLink } = require("../dist/.ia.rules/core/runtime/scripts/document-markdown");
const { extractZip } = require("../dist/.ia.rules/core/runtime/scripts/archive");
const trace = require("../dist/.ia.rules/core/runtime/scripts/rcf-trace");
const distribution = path.resolve(__dirname, "../dist");
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "consumidor-documental-"));

function write(root, file, content) {
  const dest = path.join(root, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, content);
}
function git(root, ...args) {
  return cp.execFileSync("git", args, { cwd: root, encoding: "utf8", windowsHide: true }).trim();
}
function commit(root, name) {
  git(root, "add", ".");
  git(root, "commit", "--allow-empty", "-qm", name);
  return git(root, "rev-parse", "HEAD");
}
function repository(name) {
  const root = path.join(scratch, name);
  fs.mkdirSync(root);
  git(root, "init", "--initial-branch=main", "--quiet");
  git(root, "config", "user.email", "consumer@example.invalid");
  git(root, "config", "user.name", "Consumer");
  write(root, ".gitignore", ".ia.rules/cache/\n");
  write(root, "AGENTS.md", fs.readFileSync(path.join(distribution, "AGENTS.md")));
  write(root, "package.json", JSON.stringify({ name: "contador", author: "Equipe Contador", engines: { node: ">=22" } }));
  return root;
}

try {
  const root = repository("produto");
  const docs = "_docs";
  write(root, "docs/entrada.txt", "Reserva da aplicação");
  write(root, docs + "/uso.md", "# Uso\n\nExecute o comando no README.");
  write(root, docs + "/tecnica.md", "# Técnica\n\nO núcleo conta os argumentos.");
  write(root, "src/contar.cjs", "console.log(process.argv.slice(2).length);\n");
  write(root, ".github/workflows/teste.yml", "name: Teste\non: push\njobs:\n  teste:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: node src/contar.cjs um dois\n");
  const workflow = "https://github.com/example/contador/actions/workflows/teste.yml";
  const readme = "# Contador\n\nConta os argumentos recebidos na linha de comando. Requer Node.js 22 ou posterior.\n\n" +
    "[![Teste](" + workflow + "/badge.svg?branch=main)](" + workflow + "?query=branch%3Amain)\n\n" +
    "```sh\nnode src/contar.cjs um dois\n```\n\n[Uso](_docs/uso.md) · [Técnica](_docs/tecnica.md) · [Contrato](RCF.md) · [Governança](AGENTS.md)\n\nMantido pela Equipe Contador.\n";
  write(root, "README.md", readme);
  write(root, "RCF.md", "# Contrato\n\nA contagem DEVE preservar os argumentos.\n");
  const page = documentPage(readme);
  for (const { href } of page.links) {
    const link = localLink("README.md", href);
    if (link) assert.ok(fs.existsSync(path.join(root, link.name)), href);
  }
  assert.ok(fs.existsSync(path.join(root, ".github/workflows", new URL(workflow).pathname.split("/").pop())));
  assert.ok(page.links.some(l => l.href === workflow + "?query=branch%3Amain"));
  assert.ok(page.links.some(l => l.image && l.alt === "Teste"));
  assert.ok(readme.includes(JSON.parse(fs.readFileSync(path.join(root, "package.json"))).author));
  assert.ok(!fs.existsSync(path.join(root, "LICENSE")) && !/licença|license/iu.test(readme));
  const [, ...args] = /\n(node [^\n]+)\n/u.exec(readme)[1].split(" ");
  assert.equal(cp.execFileSync(process.execPath, args, { cwd: root }).toString().trim(), "2");
  commit(root, "Legado");
  assert.equal(portal.workingRcf(root).modular, false);
  trace.migrateConstructor(root, "RCF.md", { constructorNormative: true, ft: "FT-130" });
  const original = fs.readFileSync(path.join(root, "RCF.md"));
  const config = { documents: ["README.md", docs], rcf: { directory: ".RCF", reason: "A instalação reserva _RCF para o banco de dados." }, native: ["_produto/src/api.ts", "_produto/src/build.sh"] };
  write(root, "config/documentation.json", JSON.stringify(config));
  write(root, ".RCF/contagem.md", original);
  write(root, "RCF.md", "# Índice\n\n[Contagem](.RCF/contagem.md#contrato)\n");
  write(root, "_produto/src/api.ts", "/** Conta argumentos. */\nexport const count = (args: string[]) => args.length;");
  write(root, "_produto/src/build.sh", "## Prepara a distribuição.\necho internal\n");
  write(root, "_site/src/index.html", '<a href="/portal/">Documentação</a>');
  // Duas saídas a partir do mesmo núcleo TypeScript e um adaptador Python que consome seu resultado.
  const build = path.join(root, "out", process.platform + "-" + process.arch);
  fs.mkdirSync(build, { recursive: true });
  const esbuild = require("esbuild");
  for (const [platform, format, name] of [["node", "cjs", "contador.cjs"], ["browser", "esm", "contador.mjs"]]) {
    esbuild.buildSync({ entryPoints: [path.join(root, "_produto/src/api.ts")], bundle: true,
      platform, format, outfile: path.join(build, name) });
  }
  assert.equal(require(path.join(build, "contador.cjs")).count(["a","b"]), 2);
  write(root, "_produto/python/__main__.py", "import json, sys\nprint(json.loads(sys.argv[1])['contagem'])\n");
  const python = process.env.PYTHON || "python";
  const archive = path.join(build, "contador.pyz");
  cp.execFileSync(python, ["-m", "zipapp", path.join(root, "_produto/python"), "-o", archive]);
  const browserCount = cp.execFileSync(process.execPath, ["--input-type=module", "-e",
    'import {count} from "./contador.mjs"; console.log(JSON.stringify({contagem:count(["a","b"])}))'], { cwd: build }).toString();
  assert.equal(cp.execFileSync(python, [archive, browserCount]).toString().trim(), "2");
  assert.deepEqual(trace.relocate(root, "RCF.md"), { moved: 1 });
  assert.equal(trace.validate(root).material, 1);
  assert.deepEqual(fs.readFileSync(path.join(root, ".RCF/contagem.md")), original);
  const index = fs.readFileSync(path.join(root, "RCF.md"));
  write(root, ".RCF/extra.md", "# Outra regra");
  assert.throws(() => portal.workingRcf(root), /RCF_MODULO_ORFAO/u);
  fs.unlinkSync(path.join(root, ".RCF/extra.md"));
  for (const [bad, diagnostic] of [["alvo.md", /RCF_LINK_QUEBRADO/u], [".RCF/contagem.md#antes", /RCF_ANCORA_AUSENTE/u]]) {
    write(root, "RCF.md", index + "\n[Veja](" + bad + ")\n");
    assert.throws(() => portal.workingRcf(root), diagnostic);
  }
  write(root, "RCF.md", index);
  commit(root, "Modularização");
  const fallback = portal.generatePortal(root, [], "main");
  assert.deepEqual(fallback.states.map(s => s.label), ["main"]);
  assert.throws(() => portal.generatePortal(root, [], "dev"), /BRANCH_PRIMARIA/u);
  const releases = [];
  for (let i = 1; i <= 14; i++) {
    if (i === 3) write(root, ".RCF/contagem.md", original + "\nExemplo de contagem.\n");
    if (i === 5 || i >= 7) write(root, docs + "/uso.md", "# Uso\n\nRevisão " + i);
    const label = "v1.0." + i;
    releases.push({ label, ref: commit(root, label) });
  }
  const sparse = portal.generatePortal(root, releases.slice(0, 6));
  assert.deepEqual(sparse.states.map(s => s.label), ["v1.0.5", "v1.0.3", "v1.0.1"]);
  const history = portal.generatePortal(root, releases);
  assert.equal(history.states.length, 11);
  assert.equal(history.latest, history.releases.at(-1).digest);
  const html = fs.readFileSync(path.join(history.output, "index.html"), "utf8");
  assert.match(html, /<label>Estado documental <select/u);
  assert.match(html, /selected>v1\.0\.14/u);
  assert.doesNotMatch(html, /<option[^>]*>(?:main|master)/u);
  for (const match of html.matchAll(/(?:href|value)="([^"#]+)"/gu)) {
    if (!match[1].includes(":") && !["AGENTS.md"].includes(match[1])) assert.ok(fs.existsSync(path.join(history.output, decodeURIComponent(match[1]))), match[1]);
  }
  const [first, second] = releases.slice(0,2).map((r, i) => portal.packageDocumentation(root, "1.0." + (i+1), r.ref));
  assert.notEqual(first.asset, second.asset);
  assert.equal(first.sha256, second.sha256);
  const extracted = path.join(scratch, "descompactado");
  extractZip(fs.readFileSync(path.join(root, first.asset)), extracted);
  assert.deepEqual(fs.readFileSync(path.join(extracted, ".RCF/contagem.md")), original);
  assert.match(fs.readFileSync(path.join(extracted, "_produto/src/build.sh.md"), "utf8"), /Prepara a distribuição/u);
  assert.ok(!first.files.some(f => !f.endsWith(".md")));
  assert.equal(fs.readFileSync(path.join(root, "docs/entrada.txt"), "utf8"), "Reserva da aplicação");
  const product = repository("origem-separada");
  write(product, "config/documentation.json", JSON.stringify({ ...config, source: { repository: "../produto", revision: releases[0].ref } }));
  commit(product, "Fixa origem por revisão");
  assert.equal(portal.snapshot(product, "HEAD").digest, first.contentSha256);
  assert.deepEqual(portal.packageDocumentation(product, "2.0.0").files, first.files);
  console.log("DOCUMENTATION_CONSUMER_OK");
} finally { fs.rmSync(scratch, { recursive: true, force: true }); }

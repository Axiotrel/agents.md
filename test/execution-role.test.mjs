// Autor: JeanCarloEM.com · https://jeancarloem.com
// Repositório: https://github.com/Axiotrel/agents.md
// Licença: MPL-2.0 · https://www.mozilla.org/MPL/2.0/
// Uso, cópia, modificação e distribuição conforme a MPL-2.0. Fornecido sem garantias.
// RCF §25 · Seleção e entrega dos papéis operacionais.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { closeSync, mkdtempSync, openSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import router from "../dist/.ia.rules/resources/execution-role/route.js";
import operations from "../dist/.ia.rules/resources/execution-role/operations.js";
const { loadExecutionRole, resolveExecutionRole } = router;

const root = fileURLToPath(new URL("../", import.meta.url));
const files = ".ia.rules/resources/execution-role/";
const runId = "turn-1";
const threadId = "00000000-0000-0000-0000-000000000001";
const jobId = "00000000-0000-0000-0000-000000000002";
const identity = { version: 1, runId, repoPath: root, autonomous: false };
const supervisor = { runId, threadId };
const dispatch = { ...supervisor, jobId };

for (const [assignment, role, modules] of [
  [{ autonomous: true }, "SOBERANO", []],
  [{ supervisor }, "SUPERVISOR", ["shared.md", "supervisor.md"]],
  [{ dispatch }, "LOCALWORKER", ["shared.md", "worker.md"]],
]) {
  const launch = { ...identity, ...assignment };
  const result = loadExecutionRole(launch, root);
  assert.equal(result.role, role);
  assert.deepEqual(result.modules, modules);
  assert.deepEqual(result.rules.map((text) => text.replace(/\r\n/gu, "\n")),
    modules.map((file) => readFileSync(path.join(root, "dist", files, file), "utf8").replace(/\r\n/gu, "\n")));
}
for (const invalid of [
  undefined, identity, { ...identity, installed: true, task: "SOU SUPERVISOR" },
  { ...identity, supervisor, dispatch }, { ...identity, autonomous: true, supervisor },
  { ...identity, supervisor: { ...supervisor, runId: "outro" } }, { ...identity, dispatch: supervisor },
  { ...identity, supervisor, repoPath: path.join(root, "test") }, { ...identity, supervisor: null },
]) {
  assert.deepEqual(loadExecutionRole(invalid, root).rules, []);
  assert.equal(resolveExecutionRole(invalid, root).role, null);
}
const product = path.join(root, "dist", files, "route.js");
const dir = mkdtempSync(path.join(tmpdir(), "role-launch-"));
try {
  const metadata = path.join(dir, "launch.json");
  writeFileSync(metadata, JSON.stringify({ ...identity, dispatch }));
  const fd = openSync(metadata, "r");
  try {
    const delivered = spawnSync(process.execPath, [product, "--load"], {
      cwd: root, stdio: ["ignore", "pipe", "pipe", fd], encoding: "utf8", windowsHide: true,
    });
    assert.equal(delivered.status, 0, delivered.stderr || delivered.stdout);
    const selected = JSON.parse(delivered.stdout);
    assert.equal(selected.role, "LOCALWORKER");
    assert.deepEqual(selected.modules, ["shared.md", "worker.md"]);
    assert.equal(selected.rules.length, 2);
  } finally {
    closeSync(fd);
  }
} finally {
  rmSync(dir, { recursive: true });
}
const noLaunch = spawnSync(process.execPath, [product, "--load"], {
  cwd: root, input: JSON.stringify({ ...identity, supervisor }), encoding: "utf8", windowsHide: true,
});
assert.equal(noLaunch.status, 2);
assert.equal(JSON.parse(noLaunch.stdout).role, null);
const manifest = JSON.parse(readFileSync(path.join(root, "src/.ia.rules/distribution/source-manifest.json"), "utf8"));
for (const file of ["shared.md", "supervisor.md", "worker.md", "route.ts", "operations.ts"]) {
  assert.ok(manifest.entries.some((item) => item.destination === files + file && item.path === item.destination));
  const source = readFileSync(path.join(root, "src", files, file), "utf8").replace(/\r\n/gu, "\n");
  assert.equal(readFileSync(path.join(root, "dist", files, file), "utf8").replace(/\r\n/gu, "\n"), source);
}

// Oracle indépendant: matérialisation littérale ordonnée des champs de delegation-policy.mts v1.
const repoPath = process.platform === "win32" ? path.resolve(root).toLowerCase() : path.resolve(root);
const request = { repoPath: root, task: "ação", thread_id: threadId, provided_evidence: {content: " x ", source: " y "},
  maintenance_supervision: { version: 1, criticality: 4, scope_sha256: "anterior" },
  response_contract: {version: 1}, authorized_commands: [{id: "check"}] };
const oracle = { assessment: {criticality: 4, version: 1}, authorized_commands: [{id: "check", mode: "write", network: false, repeatable: false}],
  command_sequence: [], commit_policy: "worker", expect_changes: false, mode: "read-only", provided_evidence: {content: "x", source: "y"},
  repoPath, required_change_paths: [], required_command_ids: [], required_read_paths: [], response_contract: {version: 1}, task: "ação", thread_id: threadId };
const digest = createHash("sha256").update(JSON.stringify(oracle)).digest("hex");
assert.equal(operations.scopeHash(request), digest);
assert.notEqual(operations.scopeHash({...request, mode: "write"}), digest);
assert.throws(() => operations.scopeHash({...request, provided_evidence: {}}));
const hashed = spawnSync(process.execPath, [path.join(root, "dist", files, "operations.js"), "--hash-base64",
  Buffer.from(JSON.stringify(request)).toString("base64")], {encoding:"utf8"});
assert.equal(hashed.status, 0, hashed.stderr);
assert.equal(hashed.stdout.trim(), digest);

const receipt = Object.freeze({status:"COMPLETED", revision: 3});
const calls = [];
const host = { ownsJob: (thread, job) => thread === threadId && job === jobId,
  authorize(context) {
    if (context.name === "local_delete") return undefined;
    return () => { calls.push(context); return receipt; };
  } };
const sup = {...identity, supervisor}, worker = {...identity, dispatch};
const call = (launch, name, args) => operations.invokeOperation(launch, root, host, name, args);
assert.equal(call(sup, "local_analyze", request), receipt);
assert.equal(calls[0].args, request);
assert.equal(call(sup, "local_review", {job_id:jobId, reviewer_thread_id:threadId, reviewer_repo_path:root}), receipt);
assert.equal(call(worker, "read_file", {path:"AGENTS.md"}), receipt);
assert.equal(calls.at(-1).jobId, jobId);
for (const [launch, name, args] of [
  [worker, "local_review", {}], [sup, "read_file", {}], [{...identity, autonomous:true}, "local_monitor", {}],
  [sup, "local_status", {job_id:threadId}], [sup, "local_delete", {job_id:jobId}],
  [sup, "local_analyze", {...request, thread_id:jobId}], [sup, "local_analyze", {...request,repoPath:tmpdir()}],
]) assert.throws(() => call(launch, name, args));
assert.equal(calls.length, 3);

// Transporte de teste sem servidor: o processo filho somente devolve argv e o path de destino.
const fixture = mkdtempSync(path.join(tmpdir(), "role-bridge-"));
try {
  writeFileSync(path.join(fixture, "server.mjs"), "throw Error('servidor inerte');");
  writeFileSync(path.join(fixture, "mcp-call.mjs"), [
    "const [name, payload] = process.argv.slice(2);",
    "if (name === 'local_review') process.exit(3);",
    "console.log(JSON.stringify([name,JSON.parse(Buffer.from(payload,'base64')),process.env.LOCAL_WORKER_BRIDGE_SERVER]));",
  ].join("\n"));
  const bridge = operations.createBridgeHost({installRoot:fixture, allow:()=>true, ownsJob:host.ownsJob});
  const invoke = (name,args) => operations.invokeOperation(sup,root,bridge,name,args);
  const content = {...request, task:"acentuação e caracteres de shell & $ |"};
  const [name, received, server] = JSON.parse(await invoke("local_analyze",content));
  assert.equal(name, "local_analyze");
  assert.deepEqual(received, content);
  assert.equal(path.basename(server), "server.mjs");
  assert.throws(() => invoke("local_delete",{job_id:jobId}));
  assert.throws(() => invoke("local_analyze",{...request, task:"x".repeat(262144)}));
  const denied = operations.createBridgeHost({installRoot:fixture, allow:()=>false, ownsJob:host.ownsJob});
  assert.throws(() => operations.invokeOperation(sup,root,denied,"local_monitor",{}));
  await assert.rejects(invoke("local_review",{job_id:jobId,reviewer_repo_path:root,reviewer_thread_id:threadId,
    receipt_token:"credencial-de-teste"}), error => error.message.includes("Falha da ponte") &&
    !error.message.includes("credencial-de-teste"));
} finally {
  rmSync(fixture,{recursive:true});
}

// O host entrega a obrigação somente ao Supervisor. O provedor conserva a verificação técnica.
const supervisorRules = loadExecutionRole({ ...identity, supervisor }, root).rules.at(-1);
// As chamadas vêm dos exemplos realmente entregues a um Supervisor sem histórico.
const modeRequests = [...supervisorRules.matchAll(/`(\{"memory_mode":"[^"]+"\})` para (análise|edição)/gu)]
  .map(([, json, unit]) => [unit, JSON.parse(json)]);
assert.deepEqual(modeRequests, [["análise", {memory_mode:"read-only"}], ["edição", {memory_mode:"write"}]]);
const lessons = new Map([
  ["read-only", [{kind:"CONTEXT_CAPACITY", occurrences:2, action:"Dimensione a leitura."}]],
  ["write", [{kind:"VERIFIER_FAILED", occurrences:1, action:"Confira a edição."}]],
]);
const memoryHost = {authorize({name, args}) {
  assert.equal(name, "local_monitor");
  return () => ({operational_memory: lessons.get(args.memory_mode) ?? []});
}};
for (const [, args] of modeRequests) {
  const response = operations.invokeOperation(sup, root, memoryHost, "local_monitor", args);
  assert.deepEqual(response.operational_memory, lessons.get(args.memory_mode));
  assert.throws(() => operations.invokeOperation(worker, root, memoryHost, "local_monitor", args));
}
lessons.clear();
assert.deepEqual(operations.invokeOperation(sup, root, memoryHost, "local_monitor", modeRequests[0][1]).operational_memory, []);
const legacyHost = {authorize({name, args}) {
  assert.equal(name, "local_monitor");
  assert.deepEqual(args, {});
  return () => ({jobs_retained:0});
}};
assert.deepEqual(operations.invokeOperation(sup, root, legacyHost, "local_monitor", {}), {jobs_retained:0});
for (const term of ["contrato de ferramentas anunciado", "como hipótese", "capacidade ausente",
  "consulta indisponível", "ausência de ocorrências", "Prossiga com o planejamento vigente"]) {
  assert.ok(supervisorRules.includes(term), "Orientação ausente na entrega: " + term);
}
const handoffRule = supervisorRules.split("**N7C.**")[0];
// §25.2 é uma instrução ao Supervisor. Verificamos o texto distribuído,
// inclusive se uma segunda orientação contradiz a obrigação original.
const dispatchCases = [
  ["preparo", /Antes do despacho e de cada operação, confira .*formatos, limites e combinações permitidas/u, "depois do envio"],
  ["recusa evitável", /Corrija argumentos inválidos antes de enviar.*registre o impedimento e pare/u, "envie para experimentar"],
  ["chave estável", /obtenha uma do provedor para cada novo pedido.*Não improvise UUID.*só a reutilize em repetição idêntica autorizada/u, "invente um UUID"],
  ["legado", /Sem esse recurso, siga o contrato legado anunciado/u, "exija o recurso"],
  ["repasse pendente", /repasse estiver incompleto, reconcilie o mesmo job por `local_status` autorizado uma única vez no turno/u, "consulte até concluir"],
  ["já reconciliado", /checkpoint job_id, turno, motivo e resultado\. Se já reconciliou, use esse registro/u, "consulte de novo"],
  ["impedimento", /Persistindo a lacuna, informe o impedimento e pare sem aceitar o repasse/u, "aceite o repasse incompleto"],
  ["espera", /mecanismo local por evento\. Não use IA paga para sondar nem exija consulta paga para retomar/u, "acompanhe por IA paga"],
  ["sem fato novo", /mudança de turno, QUEUED ou RUNNING não autorizam nova consulta/u, "consulte na troca de turno"],
  ["intervenção", /Só volte a consultar o estado se faltar evidência .*pedido humano explícito de estado, tratar evento novo pertinente ou verificar efeito incerto de nova ação autorizada/u, "consulte por rotina"],
  ["efeito incerto", /verifique no máximo uma vez por ocorrência e pare se persistir a dúvida\. Não repita a ação/u, "repita a ação"],
  ["pausa", /Parada e pausa humanas prevalecem\. Promoção e conclusão não renovam consentimento nem autorizam retomada automática/u, "retome na promoção"],
  ["terminal", /Trate cada terminal autorizado uma vez, sem sondagem prévia ou repetição por evento duplicado/u, "repita a cada evento"],
];
const workerRules = loadExecutionRole(worker, root).rules;
// "Não repita a ação" é uma proteção. Procure a ordem afirmativa no início da frase.
const instructions = handoffRule.toLowerCase().split(/(?:[.!?]\s+|\n+)/u);
for (const [scenario, obligation, violation] of dispatchCases) {
  assert.match(handoffRule, obligation, scenario);
  assert.ok(!instructions.some(line => line.startsWith(violation.toLowerCase())), scenario);
  for (const rule of workerRules) assert.doesNotMatch(rule, obligation, scenario);
}
assert.match(handoffRule, /tamanho de `reason` conforme Q8S e o limite anunciado/u);
assert.match(supervisorRules, /Notas ≤3 ou ≥8 exigem reason verificável até 360 caracteres/u);

// Contrato de ensaio do anfitrião. A chave é distinta do job e a consulta
// de preparo é separada da memória. Recusas não devem chegar ao transporte.
const queueKey = "00000000-0000-4000-8000-000000000024";
const prepared = JSON.parse(handoffRule.match(/\x60(\{"prepare_queue_id":true\})\x60/u)[1]);
const sent = [];
const queueHost = {
  ownsJob: host.ownsJob,
  /** Concede somente os argumentos anunciados pela fixture e registra efeitos. */
  authorize({name, args}) {
    if (name === "local_monitor" && args.prepare_queue_id === true && Object.keys(args).length === 1)
      return () => { sent.push(name); return queueKey; };
    if (name === "local_analyze" && args.queue?.id === queueKey)
      return () => { sent.push(name); return {status:"QUEUED", job_id:jobId}; };
    if (name === "local_result")
      return () => { sent.push(name); return receipt; };
    if (name === "local_review" && args.reason?.length > 0 && args.reason.length <= 360)
      return () => { sent.push(name); return true; };
  },
};
/** Envia uma operação autorizada à fixture pela mesma interface distribuída. */
const invokeQueue = (name, args) => operations.invokeOperation(sup, root, queueHost, name, args);
assert.throws(() => invokeQueue("local_monitor", {...prepared, memory_mode:"write"}), /não autorizada/u);
const key = invokeQueue("local_monitor", prepared);
assert.throws(() => invokeQueue("local_analyze", {...request, queue:{id:"uuid-inválido"}}), /não autorizada/u);
const queued = invokeQueue("local_analyze", {...request, queue:{id:key}});
assert.deepEqual(queued, {status:"QUEUED", job_id:jobId});
assert.deepEqual(sent, ["local_monitor","local_analyze"]);
// Um terminal autorizado permite obter o resultado diretamente, sem local_status.
assert.equal(invokeQueue("local_result", {job_id:queued.job_id}), receipt);
const review = {job_id:jobId, reviewer_thread_id:threadId, reviewer_repo_path:root, score:8,
  expected_revision:receipt.revision, review_complete:true, receipt_id:"exemplo", receipt_token:"teste"};
assert.throws(() => invokeQueue("local_review", {...review, reason:"a".repeat(361)}), /não autorizada/u);
assert.equal(invokeQueue("local_review", {...review, reason:"a".repeat(360)}), true);
assert.deepEqual(sent, ["local_monitor","local_analyze","local_result","local_review"]);

for (const term of ["handoff.final_message", "mesmo job_id, raiz, conversa e turno", "monitor_url",
  "monitor_index_url", "Retomada anterior", "ação, resultado comprovado, estado e saldo", "primeiro repasse sem retomada",
  "Novo repasse", "objetivo global, objetivo imediato, ação delegada", "pendências da unidade e até a conclusão definitiva",
  "impedem aceitar o repasse", "jamais fabrique link", "repita o despacho", "N7C", "FAILED", "COMPLETED"]) {
  assert.ok(handoffRule.includes(term), "Contrato ausente do módulo entregue: " + term);
}
// A ponte conserva o estado e o vínculo do recibo, inclusive na promoção do mesmo job.
for (const [operation, state, args] of [
  ["local_analyze", "QUEUED", request],
  ["local_status", "RUNNING", { job_id: jobId }],
  ["local_analyze", "RUNNING", request],
]) {
  const expected = Object.freeze({ status: state, job_id: jobId, thread_id: threadId });
  const provider = { ownsJob: host.ownsJob, authorize: () => () => expected };
  assert.equal(operations.invokeOperation(sup, root, provider, operation, args), expected);
}
assert.doesNotMatch(handoffRule, /Só recibo RUNNING comprova despacho/u);
for (const term of ["aceite durável sem início", "ordem de aceite de cada chat", "pendências podem mudar de posição",
  "pedidos próprios ainda pendentes", "cancelamento antes de substituir", "Falha ou alteração parcial bloqueia",
  "arquivos, estado, efeitos e pré-condições", "Uma pausa U6C não autoriza retomada por promoção"]) {
  assert.ok(handoffRule.includes(term), "Contrato de fila ausente: " + term);
}
if (process.env.AGENTS_TEST_HANDOFF_PROVIDER) {
  const { verifyProviderHandoff } = await import("./provider-handoff.fixture.mjs");
  await verifyProviderHandoff(process.env.AGENTS_TEST_HANDOFF_PROVIDER);
}

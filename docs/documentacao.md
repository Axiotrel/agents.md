# Documentação de uma versão

Na página de releases, baixe **Documentação (ZIP)** para consultar a documentação e o contrato daquela versão sem conexão. A partir da v0.1.20, o arquivo se chama `documentation-v<VERSÃO>.pkzip` para que atualizadores antigos reconheçam apenas o pacote do produto como instalável. Se o seu descompactador exigir a extensão `.zip`, renomeie o arquivo baixado. Na v0.1.19, ele se chama `documentation-v0.1.19.zip`. [Releases do Axiotrel](https://github.com/Axiotrel/governance/releases)

## Publicar o pacote de um produto

Em `package.json`, preserve os demais campos de `agentsGovernance` e acrescente uma seleção explícita como esta dentro desse objeto.

```json
{
  "release": {
    "assets": [
      { "source": "out/app.zip", "name": "aplicativo-v{version}.zip" },
      { "source": "out/manual.pdf", "name": "manual.pdf" }
    ]
  }
}
```

1. Gere o pacote e eventuais anexos pelo build do produto. Use caminhos relativos, sem componentes ocultos ou externos. Liste somente arquivos públicos. O primeiro item é o pacote principal. O orquestrador acrescenta notas e documentação. Nomes de destino devem ser distintos, inclusive quando comparados sem distinguir caixa.
2. Com as fontes documentais e o RCF versionados, rode `npm run release -- 2.1.0 --dry-run`. Confira o perfil, a seleção, o workflow e o estado do Git. O ensaio lê as entradas locais, sem publicar ou executar os hooks.
3. Com o Git limpo na branch de desenvolvimento, rode `npm run release -- 2.1.0`. O mecanismo chama os hooks de preparo e verificação e registra os arquivos em `dist/releases/v2.1.0/`. O envio ocorre após validação local. O manifesto `release.json` desse diretório registra a revisão e os nomes, tamanhos e hashes. O arquivo da Norma é exclusivo do construtor.
4. No workflow do produto, conserve a cadeia oficial de gatilho, `agent:release`, publicação e hook `published`. Use o campo `assets` do manifesto como lista de anexos, cada um relativo ao diretório da versão. O manifesto é controle interno. Publique os anexos no commit do gatilho. Para a confirmação remota use GitHub CLI com suporte a digest SHA-256.
5. Em falha de preparo, corrija a causa e repita a mesma versão. A retomada confere a seleção e preserva a entrega materializada. Se a tag já estiver publicada, confira o workflow e os anexos existentes antes de qualquer nova operação. Uma divergência exige investigação e nunca justifica apagar a tag ou sobrescrever os arquivos.

## Gerar e publicar o portal

Em um consumidor com a governança instalada, execute `npm run agent:docs -- portal` com as tags locais atualizadas e acesso de leitura ao GitHub pelo `gh`. Abra `.ia.rules/cache/documentation/portal/index.html`. A entrada abre o estado publicado mais recente. Para consultar outro estado, selecione sua versão e pressione **Abrir**. Em `history.json`, cada release identifica seu commit, a revisão documental e o hash de conteúdo. A publicação em um host é opcional.

O comando lê os blobs Git das releases publicadas. Para outro provedor, o hook oficial `.ia.rules/hooks/publish.js` pode chamar `generatePortal(rootDir, releases, primary)` de `.ia.rules/scenarios/content-publication/scripts/documentation-portal.js`. Forneça a lista de objetos `{ label, ref }` da publicação mais antiga à mais nova. Quando a lista estiver vazia, informe a primária comprovada (`main` ou `master`). O hook entrega o diretório `output` ao mecanismo de hospedagem do consumidor. Para o GitHub, `buildPublishedPortal(rootDir)` resolve também o inventário. O hook de release `verify` recebe `payload.documentation` com caminho do ZIP, inventário e hashes.

## Selecionar as fontes

A configuração opcional `config/documentation.json` é lida na revisão do produto. Por padrão entram o README e os Markdown de `docs/`, quando existentes, além do RCF. `documents` aceita arquivos Markdown e diretórios. `native` aceita fontes JS/TS com comentários JSDoc e scripts shell com blocos iniciados por `##`. O pacote contém somente o texto documental extraído dessas fontes. Imagens locais PNG, JPEG, GIF, WebP e AVIF referenciadas no Markdown acompanham os documentos. `repositoryUrl` aponta para o repositório web de origem dos links fora da seleção.

Para usar um checkout documental separado, defina `source.repository` com seu caminho, `source.revision` com o hash integral do commit e `source.url` com a URL web do repositório. O checkout só precisa estar disponível para leitura. As seleções de fontes e RCF se aplicam a essa revisão.

## Verificar e reorganizar o RCF

Execute `npm run agent:rcf` antes e depois da alteração. O leitor aceita o RCF monolítico legado e verifica o índice modular, seus links, âncoras e módulos em `_RCF/`. Para registrar uma exceção, use `rcf.entry`, `rcf.directory` e `rcf.reason` na configuração, além de explicar no índice o motivo e o destino efetivo.

Se o consumidor já usa o mapa de rastreabilidade, conserve textos e assinaturas ao mover as cláusulas. Após atualizar o índice, rode `npm run agent:rcf:trace -- relocate --rcf RCF.md`. A transferência exige correspondência única de cada sentença antiga e valida o mapa antes de gravar. Confira o diff e execute `npm run agent:rcf:trace -- validate`.

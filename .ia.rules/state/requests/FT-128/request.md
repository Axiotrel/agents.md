https://github.com/Axiotrel/agents.md/issues/20

Estrutura contextual de repositórios, documentação, portais e produtos multiplataforma

# [Normas] Estrutura contextual de repositórios, documentação, portais e produtos multiplataforma

## Objetivo
Normatizar critérios reutilizáveis para **organizar repositórios consumidores e decidir onde criar, gerar, copiar ou mover arquivos e diretórios**, assegurando padronização, rastreabilidade e equivalência até onde tecnicamente viável, sem violar reservas de nomes, namespaces e caminhos exigidas pelo produto ou pelas regras de negócio.

**Obrigatoriedade sob demanda:** todas as regras pertinentes DEVEM ser cumpridas, mas seus cenários e instruções detalhadas DEVEM ser carregados no contexto de IA/agentes/scripts **somente quando a tarefa efetivamente exigir** decisões de estrutura, documentação, publicação ou multiplataforma. Manter apenas mecanismos mínimos de descoberta e acionamento; não carregar indiscriminadamente todo o conteúdo normativo.

## Requisitos

### 1. Layout, caminhos e configurações
- Priorizar convenções consolidadas de nomenclatura, profundidade e organização. Inspecionar previamente caminhos reservados na raiz e em subdiretórios; definir caminhos canônicos e *fallbacks* previsíveis, evitando colisões e preservando o espaço reservado ao produto.
- Tratar os caminhos abaixo como **exemplos adaptáveis**, não imposições: documentação em `/docs`, `/.docs` ou `/_docs`; RCF em `/RCF`, `/.RCF` ou `/_RCF`; site em `/.site` ou `/_site`; demo em `/.demo` ou `/_demo`; produto em `/src` quando adequado e livre, ou em componente próprio como `/.<produto>` ou `/_<produto>` quando necessário.
- Quando produto, site institucional e/ou demo coexistirem, **segregar inequivocamente suas implementações**, sem misturar códigos e ativos de finalidades diferentes. Cada componente aninhado PODE reproduzir sua própria estrutura convencional (`src/`, `scripts/`, `assets/` etc.), mantendo integração e gestão coesas no repositório único. Não exigir encapsulamento do produto quando `/src` direto for mais apropriado.
- Centralizar configurações que atravessam produto, site, demo, documentação técnica, documentação de uso e RCF em **um local comum**, facilmente identificável por humanos, scripts e IA; permitir sobreposições específicas bem delimitadas, sem duplicação ou ambiguidade.
- Respeitar normas e fluxos já existentes, inclusive o comando `publish` e eventual publicação em GitHub Pages, **quando aplicáveis**, sem pressupor a necessidade de publicação para todo componente.

### 2. Documentação e RCF
- Separar documentalmente **conteúdo técnico** e **orientação de uso**, em subdiretórios ou organização equivalente inequívoca. Ambos DEVEM ser explícitos, claros, objetivos, concisos, lógicos, coesos e coerentes.
- A documentação de uso DEVE servir tanto a usuários técnicos quanto leigos: linguagem simples, acessível, explicações progressivas e exemplos suficientes. Detalhamento adicional para facilitar compreensão **não autoriza redundância ou prolixidade**.
- Manter RCF (regras de negócio e diretrizes do projeto) identificáveis e separados de documentação comum, com organização e vínculos claros.

### 3. Site institucional, quando existente
- Priorizar **TypeScript, HTML e SCSS**, responsividade, iconografia apropriada (por exemplo, Font Awesome) e o cenário normativo web vigente, salvo exigência explícita do consumidor em contrário.
- Exigir apresentação elegante, profissional, atraente e minimalista, **sem ser simplista**, com linguagem acessível, concisa e suficientemente explicativa.
- Em produto open source publicado, oferecer link ao repositório e **um único botão de download** apontando para a página de releases ou equivalente.
- Se existir portal documental, fornecer link direto para sua entrada **não versionada**, que abre em `latest`; identificar e vincular o autor principal.

### 4. Portal documental e histórico por alterações reais
- Adotar preferencialmente solução/biblioteca open source ativa, segura e consolidada, com apresentação profissional, responsiva e alinhada ao cenário web normativo, admitindo adaptações justificadas.
- **Gerar/transpilar automaticamente** documentação e RCF a partir dos `.md` do repositório de origem (mesmo repositório ou separado), incorporando JSDoc, ShellDoc e equivalentes quando existentes e pertinentes, sem cópias manuais divergentes.
- Havendo releases, vincular cada **estado documental distinto** ao release em que a alteração foi publicada. Releases sem mudanças em documentação **nem** RCF NÃO criam opções adicionais no histórico. Exibir **pelo menos os dez estados documentais distintos mais recentes, quando existirem**; se houver menos, mostrar todos. Exemplo: seis releases, mas somente três estados distintos de documentação/RCF, resultam em **três opções**.
- Abrir automaticamente `latest`, entendido como **o estado documental publicado mais recente**, sem exigir seleção. Oferecer seletor acessível, discreto e perceptível (por exemplo, combobox). Usar `main`/`master` como origem **somente se não houver releases**, sem exibi-lo como versão adicional quando houver.
- **Todo release DEVE anexar ZIP próprio contendo apenas a documentação e os RCF correspondentes àquele release**, inclusive se o conteúdo for idêntico ao anterior. O ZIP por release não aumenta a contagem de estados distintos do portal.
- Implementar no **repositório normativo** mecanismos compartilháveis, eficientes, configuráveis e extensíveis por *hooks* para detectar mudanças reais, associar releases, gerar/transpilar, empacotar e publicar o conteúdo. Garantir rastreabilidade e permitir especializações sem bifurcar o núcleo.

### 5. Produto com múltiplas linguagens, plataformas e saídas
- Normatizar a organização de produtos **cross-language e cross-platform** considerando linguagem, sistema operacional, arquitetura, target e tipo de artefato (executável, biblioteca, pacote etc.). Favorecer **núcleo compartilhado**, módulos por linguagem quando necessários e isolamento apenas das diferenças reais de plataforma/target, evitando duplicação de árvores inteiras sem justificativa.
- Em linguagens compiladas, **priorizar mecanismos nativos de compilação condicional, configuração de targets, toolchains e recursos compartilhados**, para reutilizar ao máximo o mesmo código e habilitar otimizações específicas por plataforma/arquitetura/saída. Não impor uma técnica única quando a linguagem ou a cadeia de ferramentas exigir outra.
- Em linguagens interpretadas ou híbridas (por exemplo, **Node.js e Python**), normatizar equivalentes adequados: detecção/configuração de ambiente, seleção de módulos/adaptadores, pontos de entrada por target, empacotamento e distribuição específicos, preservando o máximo de código comum. **Não tratar seleção em runtime como compilação condicional** nem pressupor otimizações inexistentes.
- Definir convenções para matrizes de build/teste/publicação por OS, arquitetura, linguagem e tipo de artefato; manter saídas geradas fora do código-fonte, nomes de artefatos inequívocos e compatibilidade com reservas e fluxos existentes. Carregar esse cenário somente em tarefas relacionadas a múltiplos targets/linguagens/OS.

## Entregas e critérios de aceite
1. **Normas modulares e acionáveis por contexto:** regras obrigatórias são descobertas e carregadas apenas quando pertinentes; cenários irrelevantes não ocupam contexto. Há critérios claros para decidir destinos de criação, cópia, movimentação e geração.
2. **Estrutura compatível:** convenções e fallbacks documentados; reservas respeitadas; produto/site/demo segregados quando coexistirem; `/src` direto e subcomponentes aninhados são ambos suportados; configurações transversais centralizadas.
3. **Documentação adequada:** distinção entre documentação técnica, de uso e RCF; clareza para leigos sem prolixidade; geração automatizada a partir das fontes.
4. **Site e portal conformes:** requisitos condicionais de tecnologia, apresentação, links e publicação atendidos; `latest` abre automaticamente; seletor mostra estados documentais distintos, com até dez ou mais recentes quando disponíveis, sem contar releases inalterados.
5. **Releases íntegros:** cada release inclui ZIP documental/RCF correspondente, mesmo sem mudanças; fallback `main`/`master` ocorre apenas na ausência de releases; scripts comuns oferecem configuração e hooks.
6. **Multiplataforma validado:** convenções demonstradas para mais de uma linguagem, OS, arquitetura e tipo de saída, com compartilhamento de código, seleção condicional/adaptativa apropriada, matriz de builds e artefatos segregados.
7. **Compatibilidade verificada:** testes ou exemplos cobrem colisões/reservas, combinações parciais de componentes, repositórios separados, ausência/presença de releases, mudanças documentais esparsas e exceções justificadas do consumidor, sem regressão das normas preexistentes.

> **Escopo:** esta issue requer **normatização e implementação dos mecanismos reutilizáveis necessários no repositório normativo**, não apenas recomendações textuais. A aplicação em cada consumidor deve ocorrer sob demanda, respeitando suas restrições e precedências.


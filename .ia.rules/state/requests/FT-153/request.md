https://github.com/Axiotrel/governance/issues/25

Normatizar o ciclo de levantamento, prototipação e implementação de WebApps na governança

# Normatizar o ciclo de levantamento, prototipação e implementação de WebApps na governança

## Objetivo

Evoluir a governança [`Axiotrel/governance`](https://github.com/Axiotrel/governance) para estabelecer diretivas transversais, rigorosas e reutilizáveis que normatizem o ciclo de concepção, levantamento de requisitos, prototipação, validação, aprovação e implementação de produtos WebApp, aplicáveis e transmitidas obrigatoriamente a todos os seus consumidores.

A normatização DEVE ser incorporada pelo mecanismo mais adequado da governança — cenário, skill, instrução ou outro recurso — respeitando sua arquitetura, hierarquia, modularidade e critérios de herança, sem duplicações ou acoplamentos desnecessários.

## Requisitos

1. **Pesquisa e fundamentação:** utilizar o texto de referência fornecido nesta Issue como ponto de partida, não como norma a ser reproduzida arbitrariamente. Pesquisar, comparar e consolidar as melhores práticas reconhecidas e atuais da indústria, especialmente em engenharia de software, UX/UI, levantamento e rastreabilidade de requisitos, prototipação, desenvolvimento iterativo e agentivo com IA, validação e prevenção de falhas, bugs, omissões e retrabalho.

2. **Consolidação normativa:** amadurecer e integrar as referências pesquisadas em um conjunto coeso, coerente, tecnicamente fundamentado e operacionalmente aplicável. Eliminar pleonasmos, ambiguidades, contradições e redundâncias, preservando requisitos, exceções, dependências, critérios e condições relevantes. NÃO converter exemplos, tecnologias ou decisões contextuais do texto de referência em obrigações universais sem justificativa técnica.

3. **Ciclo obrigatório:** normatizar etapas, responsabilidades, entregáveis, verificações e critérios explícitos de progressão, abrangendo, no mínimo:
   - levantamento integral de funcionalidades, requisitos, fluxos, estados, restrições e critérios de aceite;
   - especificação e rastreabilidade dos requisitos;
   - prototipação navegável, abrangente, responsiva e reutilizável;
   - revisão, validação e correção de lacunas;
   - aprovação formal e identificável do protótipo;
   - implementação somente após aprovação, respeitando rigorosamente o protótipo aprovado;
   - testes, homologação e publicação.

   A aprovação do protótipo DEVE constituir bloqueio efetivo à implementação da UI de produção, não podendo ser presumida, omitida ou substituída pela validação técnica.

4. **Abrangência técnica e funcional:** contemplar responsividade, acessibilidade, usabilidade, identidade visual, componentes reutilizáveis, temas, estados de interação e carregamento, desempenho, conectividade limitada, integração, targets nativos ou híbridos quando pertinentes, fidelidade entre protótipo e implementação e preservação das funcionalidades existentes. Distinguir normas universais de requisitos condicionais, evitando impor tecnologias ou soluções sem necessidade demonstrada.

5. **Desenvolvimento agentivo:** estabelecer orientações específicas para execução por IA e agentes, incluindo levantamento sistemático, inspeção e cobertura de funcionalidades, gestão de contexto, produção e manutenção dos artefatos de prototipação, rastreabilidade, validação, identificação de lacunas e respeito aos bloqueios de aprovação. Evitar que agentes antecipem a implementação, presumam requisitos ou substituam aprovações humanas explícitas.

6. **Herança e aplicabilidade:** garantir que as diretivas sejam disponibilizadas, herdadas e aplicadas por todos os consumidores da governança, com instruções suficientemente explícitas para orientar humanos, ferramentas e agentes, sem exigir reconstrução ou interpretação arbitrária das normas.

7. **Evolução governada:** realizar a alteração incrementalmente, seguindo rigorosamente os próprios critérios de edição, organização, segmentação, validação e rastreabilidade da governança. Preservar diretivas existentes e evitar regressões, duplicações ou conflitos hierárquicos.

## Critérios de aceite

- Melhores práticas pesquisadas, confrontadas e consolidadas, com fundamentação e referências pertinentes.
- Texto de referência utilizado criticamente, complementado e amadurecido, sem reprodução arbitrária nem perda de requisitos relevantes.
- Normatização incorporada ao mecanismo adequado da governança, modular, reutilizável e aplicável a todos os consumidores.
- Ciclo de desenvolvimento, entregáveis, responsabilidades, critérios de progressão e bloqueios de aprovação inequivocamente definidos.
- Diretivas específicas para execução humana e agentiva, com mecanismos de rastreabilidade, prevenção de omissões e controle de regressões.
- Alterações realizadas conforme os próprios critérios de evolução da governança, sem degradação, redundância ou conflito com normas existentes.

**Escopo:** esta Issue trata exclusivamente da pesquisa, consolidação e incorporação da normatização à governança. NÃO solicita a prototipação ou implementação de um WebApp específico; essas atividades deverão ser conduzidas pelos consumidores, conforme as diretivas resultantes.

## Referência

```
# Normatizar, prototipar e implementar a UI/UX responsiva e multiplataforma do produto

## Objetivo

Estabelecer normas rigorosas para concepção, prototipação, validação e implementação da UI/UX, obedecendo a etapas sequenciais e com critérios explícitos de aprovação.

O desenvolvimento DEVE começar pela análise das funcionalidades existentes e pela produção de um protótipo navegável e abrangente em Figma, ferramenta de mockup ou solução tecnicamente superior, preferencialmente com possibilidade de reaproveitamento de componentes, estilos, especificações e recursos na implementação definitiva.

**A implementação da UI de produção SOMENTE PODERÁ SER INICIADA após a conclusão, revisão e aprovação explícita do protótipo.** A prototipação, sua validação e aprovação constituem etapas obrigatórias e não podem ser dispensadas, presumidas ou substituídas pelo início antecipado da implementação.

O protótipo e o produto final DEVEM contemplar integralmente todas as funcionalidades e recursos disponibilizados pelo projeto, oferecendo experiência intuitiva, acessível e inequívoca, inclusive para usuários leigos ou com pouca familiaridade tecnológica. A implementação DEVE seguir rigorosamente as normas visuais, funcionais e comportamentais estabelecidas e aprovadas na prototipação.

## 1. Etapas obrigatórias e critérios de progressão

O trabalho DEVE obedecer à seguinte sequência, respeitando integralmente os critérios de passagem entre etapas:

### Etapa 1 — Levantamento e especificação

- Identificar e mapear todas as funcionalidades, recursos, fluxos, operações, estados e possibilidades de interação existentes no projeto.
- Identificar requisitos funcionais e não funcionais, particularidades dos targets, necessidades de responsividade, acessibilidade, desempenho e integração.
- Estabelecer a cobertura funcional e os critérios necessários para avaliar a completude do protótipo.
- NÃO omitir funcionalidades ou presumir que telas representativas sejam suficientes para demonstrar o produto integralmente.

**Critério de passagem:** requisitos, funcionalidades e fluxos identificados e suficientemente especificados para orientar a prototipação.

### Etapa 2 — Prototipação integral

Produzir o protótipo navegável e abrangente, contemplando TODAS as funcionalidades, recursos, estados, fluxos e possibilidades de interação existentes no projeto, e não apenas telas representativas ou fluxos principais.

O protótipo DEVE:

- Demonstrar experiências específicas e plenamente funcionais em desktop, tablet e mobile, contemplando dimensões e orientações distintas.
- Apresentar modos claro e escuro, estados relevantes de interação, carregamento, sucesso, erro, indisponibilidade e ausência de dados.
- Demonstrar navegação, componentes, formulários, wizards, operações, transições e comportamentos necessários à compreensão integral do produto.
- Definir padrões reutilizáveis de componentes, ícones, tipografia, cores, espaçamentos, dimensões, estados, navegação, transições e demais elementos necessários à consistência da implementação.
- Priorizar ferramentas e estruturas que permitam reaproveitamento efetivo da prototipação na implementação, evitando reconstruções e divergências desnecessárias.
- Ser suficientemente completo e explícito para orientar a implementação sem depender de interpretações subjetivas ou decisões visuais arbitrárias do executor.

### Etapa 3 — Revisão e validação do protótipo

Avaliar integralmente o protótipo quanto à cobertura funcional, usabilidade, responsividade, acessibilidade, consistência, desempenho esperado, clareza e aderência aos requisitos desta Issue.

Identificar e corrigir lacunas, inconsistências, ambiguidades, deficiências de interação e inadequações visuais ou funcionais. Revisar as demonstrações nos diferentes dispositivos, orientações e temas.

**Critério de passagem:** protótipo completo, revisado, consistente e aderente aos requisitos, acompanhado da documentação necessária à avaliação e aprovação.

### Etapa 4 — Aprovação formal obrigatória

Submeter o protótipo concluído à aprovação explícita do responsável pelo produto.

- A aprovação DEVE ser inequívoca, registrada e referente à versão identificável do protótipo e de sua documentação.
- Silêncio, ausência de objeções, conclusão da prototipação ou validação técnica NÃO constituem aprovação.
- Caso haja ressalvas ou reprovação, o protótipo DEVE retornar às etapas de revisão e ajustes, até que seja aprovado.
- **É expressamente vedado iniciar a implementação da UI de produção antes dessa aprovação.**
- Até a aprovação, ficam restritas ao escopo de prototipação, especificação e validação as atividades de design e desenvolvimento visual. NÃO se deve substituir, modificar ou antecipar a implementação definitiva da interface existente.

### Etapa 5 — Implementação da UI de produção

Somente após a aprovação formal, iniciar a implementação, utilizando o protótipo aprovado como referência normativa e seguindo rigorosamente suas especificações visuais, funcionais e comportamentais.

A implementação DEVE preservar a equivalência entre protótipo e produto final. Divergências somente serão admissíveis quando tecnicamente necessárias, justificadas, documentadas e submetidas à aprovação correspondente, sem descaracterização ou regressão.

### Etapa 6 — Verificação, homologação e publicação

Validar a implementação em todos os targets e condições previstos, verificando cobertura funcional, fidelidade ao protótipo aprovado, responsividade, acessibilidade, desempenho, integração e critérios de qualidade.

Inconsistências ou regressões DEVEM ser corrigidas antes da publicação. A disponibilização pública somente poderá ocorrer após a conclusão das verificações e homologação do produto implementado.

## 2. Normas obrigatórias de UI/UX

- **Responsividade integral:** projetar e implementar experiências específicas e plenamente funcionais para desktop, tablet e mobile, contemplando dimensões, orientações e condições de uso distintas, sem perda de funcionalidades ou inconsistências.
- **Identidade visual:** adotar layout com linguagem de aplicativo, altamente iconizável, moderno, arrojado, elegante e sofisticado, com tematização clara e escura, componentes consistentes e hierarquia visual inequívoca.
- **Usabilidade:** tornar funcionalidades, opções, navegação e operações fáceis de localizar, compreender e executar. Textos DEVEM ser reduzidos ao necessário, mas suficientemente explícitos e precisos para evitar ambiguidades, omissões e interpretações incorretas. NÃO confundir simplicidade com reducionismo, nem explicitação com poluição visual.
- **Refinamento:** utilizar animações, efeitos, iluminações e transições curtas, suaves e discretas, com acabamento cuidadoso, proporcionando fluidez e continuidade sem prejudicar desempenho, acessibilidade ou capacidade de resposta.
- **Componentização:** desenvolver de forma componentizada, permitindo o reaproveitamento de qualquer elemento, componente, recurso, animação, função, código, micro código, ou outro,, aumento o reaproveitamento de recursos, diminuindo a codificação, e aumentando a segregação, o desacoplamento ao mesmo tempo que torna tudo integrável; tome como mero exemplo, não limitante, componentes TSX.
- **Puro CSS First**: para componente web based, preferir animações, efeitos, transiões e até mesmo captura e controle de estado e template/modo em puro CSS, utilizando o javascript/typescript apenas como gatilhos, interruptores ou então quando houver justifictiva tércnica plausível ou fica demonstrado superioridade de desempenho (velocidade, consumo de recursos, redução de codificação, e potencial de congelamento/lags) da implementação em javascript/typescript.
- **Boas práticas:** fundamentar decisões nas melhores práticas reconhecidas de UX, UI, acessibilidade, design responsivo, comunicação, marketing e áreas correlatas pertinentes, priorizando a experiência real de uso, a clareza e a consistência.

Essas normas DEVEM orientar tanto a prototipação quanto a implementação, constituindo critérios obrigatórios de avaliação e aceitação.

## 3. Tecnologias e implementação da UI

- Implementar a UI de produção utilizando **TypeScript, TSX, SCSS e HTML**.
- Priorizar bibliotecas e componentes open source, seguros, maduros e efetivamente mantidos, sempre que reduzirem implementação própria sem comprometer qualidade, desempenho, acessibilidade ou manutenção.
- Avaliar ferramentas e arquiteturas adequadas, como Vite, Preact, Next.js ou alternativas superiores, sem impor tecnologias antecipadamente quando a escolha depender das características e necessidades efetivas do projeto.
- Otimizar agressivamente o carregamento, a execução e a distribuição da aplicação, priorizando baixo consumo de rede, compatibilidade com conexões lentas — inclusive 2G —, redução de requisições, transferências e recarregamentos desnecessários, cache adequado e carregamento progressivo.
- Evitar dependências, bibliotecas, componentes e recursos excessivos, privilegiando soluções leves, reutilizáveis e eficientes, sem comprometer funcionalidades ou experiência.
- A implementação DEVE reproduzir fielmente a prototipação normatizada e aprovada, mantendo consistência visual, comportamental e responsiva.

## 4. Targets nativos e multiplataforma

Quando o desempenho da UI constituir ponto crítico, ou quando a implementação nativa oferecer vantagens tecnicamente relevantes de segurança, fluidez, latência, estabilidade, consumo de recursos ou integração com o sistema operacional, DEVE ser avaliada e priorizada uma arquitetura híbrida ou multiplataforma adequada aos respectivos targets.

- Considerar, conforme aplicabilidade, WebApp, Android, iOS, Linux e Windows, sem obrigar a adoção de targets que não agreguem valor ao produto.
- Avaliar individualmente soluções web-based empacotadas, como Cordova ou alternativas superiores, bem como implementações nativas ou híbridas específicas para cada sistema. A decisão DEVE considerar a criticidade das funcionalidades e o desempenho efetivamente alcançável, não apenas a facilidade de reutilização.
- Quando necessária implementação nativa, utilizar preferencialmente os componentes próprios do sistema operacional que ofereçam melhor desempenho e integração, preservando, tanto quanto tecnicamente possível, a equivalência visual, comportamental e funcional entre os targets.
- Maximizar o reaproveitamento de código, componentes, contratos e recursos comuns, admitindo particularidades por sistema e arquitetura somente quando justificadas.
- Releases com artefatos compilados DEVEM identificar inequivocamente produto, arquitetura, sistema operacional e versão, seguindo o padrão `<nomeproduto>-<arquitetura>-<os>-<versao>.<ext>`.

As decisões de arquitetura e os targets definidos DEVEM ser refletidos no protótipo antes da aprovação, quando afetarem a experiência, os componentes ou os comportamentos da interface.

## 5. Carregamento, progresso e skeleton

O protótipo e o produto final DEVEM normatizar e implementar o feedback visual de operações e carregamentos, indicando de maneira discreta, elegante, porém explícita e inequívoca, quando houver tarefas em execução, inclusive em background.

O carregamento inicial da aplicação DEVE ocorrer obrigatoriamente em duas etapas sequenciais:

1. **Conteúdo essencial:** apresentar um indicador global de progresso ou carregamento, mantendo oculto o conteúdo da aplicação até que os recursos mínimos e essenciais ao seu funcionamento estejam efetivamente disponíveis. NÃO exibir uma interface parcialmente inicializada como se estivesse pronta.
2. **Skeleton e complementação:** imediatamente após a disponibilidade do conteúdo essencial, apresentar a estrutura visual da aplicação por meio de skeletons, já diagramando os espaços e componentes enquanto os recursos e conteúdos restantes são carregados. Concluir essa etapa sem bloquear desnecessariamente a utilização do conteúdo já disponível.

Utilizar a biblioteca [`AppmiteUI/boothtml`](https://github.com/AppmiteUI/boothtml) caso já esteja integrada ao projeto. Caso contrário, consultar sua normatização como referência para aproveitar conceitos, padrões e regras aplicáveis ao carregamento e à inicialização. A biblioteca deve ser tratada apenas como referência ou dependência reutilizável, não como objeto de desenvolvimento ou generalização desta Issue.

Todo indicador de progresso, skeleton, transição ou estado de carregamento DEVE representar fielmente a operação correspondente, sem simular progresso, ocultar falhas ou induzir o usuário a acreditar que uma tarefa foi concluída quando ainda estiver em execução.

Esses comportamentos DEVEM estar contemplados e demonstrados no protótipo aprovado antes de sua implementação em produção.

## 6. Governança, consistência e preservação

- Normatizar os padrões definidos na prototipação e sua aplicação na implementação, mantendo documentação suficiente para orientar evolução, manutenção e novos componentes.
- Preservar integralmente funcionalidades, recursos, regras de negócio e capacidades existentes. A renovação visual ou arquitetural NÃO autoriza alterações funcionais, omissões ou regressões.
- Aplicar os mesmos critérios de qualidade, responsividade, acessibilidade, desempenho, identidade visual e comportamento a todos os targets, respeitando suas particularidades justificadas.
- Aplicar critérios fail-safe aos carregamentos, integrações e operações: esgotar alternativas técnicas pertinentes antes de falhar graciosamente, preservando a integridade e o funcionamento válido da aplicação.
- Manter rastreabilidade entre requisitos, protótipo, aprovação, implementação e verificações, permitindo identificar a correspondência entre cada funcionalidade especificada e sua entrega efetiva.

## Critérios de aceite

- Levantamento e especificação das funcionalidades, recursos, fluxos e estados existentes concluídos.
- Protótipo navegável e abrangente, contemplando todas as funcionalidades, fluxos, estados e recursos do projeto, em desktop, tablet e mobile, nos modos claro e escuro.
- Padrões visuais, componentes, interações, responsividade, animações e carregamentos devidamente normatizados e documentados, com possibilidade de reaproveitamento na implementação.
- Revisão e validação do protótipo concluídas, com lacunas e inconsistências corrigidas.
- **Aprovação formal, explícita e registrada do protótipo obtida antes do início da implementação da UI de produção.**
- UI de produção implementada em TypeScript, TSX, SCSS e HTML somente após a aprovação, seguindo rigorosamente as diretivas normatizadas.
- Desempenho, consumo de rede e carregamento otimizados, inclusive para conexões 2G, sem perda funcional ou comprometimento da experiência.
- Targets nativos ou híbridos avaliados quando tecnicamente pertinentes, com justificativas, compatibilidade e artefatos devidamente identificados.
- Carregamento inicial obrigatoriamente dividido entre conteúdo essencial e skeleton, com indicadores explícitos e fiéis ao estado real das operações.
- Equivalência visual, comportamental e funcional entre protótipo aprovado e produto implementado, sem divergências injustificadas, perda, degradação ou regressão.
- Verificação e homologação concluídas antes da publicação.
- Todas as funcionalidades existentes permanecem disponíveis e utilizáveis, com experiência intuitiva, consistente, sofisticada e plenamente responsiva.
```

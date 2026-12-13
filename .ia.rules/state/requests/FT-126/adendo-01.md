# [Documentação] Padronizar permanentemente o modus operandi de edição do `README.md` em repositórios filhos consumidores

OBJETIVO: normatizar em agents.md, em mecanismo apropriado, como cenário outro outro superior, capaz de ser lido e executado mesmo por localworker, o padrão de criação, edição, manutenção e elaboração de readm.md.

## Contexto

O `README.md` é a porta de entrada do repositório. Deve permitir que leitores e, principalmente, técnicos identifiquem rapidamente **o que é o projeto, qual problema resolve, como funciona em alto nível, para quem é adequado e como começar a utilizá-lo**. Não deve competir com a documentação especializada nem reproduzi-la extensivamente.

É necessário estabelecer um padrão normativo, reutilizável e permanente para os repositórios filhos consumidores, preservando as particularidades, o escopo e as limitações comprovadas de cada um.

## Objetivo

Definir e aplicar uma norma comum para criar, revisar e manter o `README.md` de todos os repositórios filhos consumidores. O README deve funcionar como apresentação executiva e técnica concisa, índice de navegação e ponto inicial de uso do respectivo repositório.

A norma comum deve ser registrada na fonte normativa adequada já existente, conforme inspeção da estrutura e da precedência documental. Não duplicar regras nem presumir caminhos, arquivos ou mecanismos inexistentes.

## Diretrizes normativas

### 1. Identidade e apresentação

- **DEVE** apresentar o nome oficial do projeto/produto, que pode diferir do nome técnico do repositório. Quando útil, identificar também o nome do repositório.
- **DEVE** incluir o logotipo oficial quando ele existir e estiver disponível para uso; **NÃO DEVE** inventar, improvisar ou substituir a identidade visual.
- **DEVE** trazer uma descrição ultrassucinta do projeto e da finalidade específica do repositório. Se ele integrar um sistema ou projeto maior, **DEVE** explicitar sua pertinência, responsabilidade e relação com esse conjunto.
- **DEVE** apresentar, sem prolixidade, o problema que pretende resolver, a abordagem adotada, sua utilidade e os cenários em que a solução é adequada. Não atribuir capacidades, benefícios ou motivações sem respaldo no estado real do projeto.

### 2. Badges e indicadores

- **DEVE** avaliar e incluir, quando existentes e pertinentes, badges do GitHub ou de serviços efetivamente utilizados, especialmente para **testes/CI, cobertura, versão, release e licença**. Outros indicadores só devem ser incluídos quando agregarem informação verificável.
- Cada badge **DEVE** refletir uma fonte real, atual e rastreável, apontar para a página ou evidência correspondente e representar corretamente branch, workflow, pacote ou release.
- **NÃO DEVE** criar badges estáticos ou dinâmicos sem fonte confiável, exibir status presumido, duplicar indicadores, manter badges obsoletos ou sugerir testes, versões, releases ou licenças inexistentes.
- A ausência de workflow, release, versão publicada ou licença **NÃO autoriza** criar esses recursos apenas para preencher o README ou exibir um badge. Não inferir nem escolher licença.

### 3. Conteúdo de orientação

O README **DEVE** apresentar, conforme aplicabilidade e evidência no repositório:

- **Visão geral:** finalidade, problema, solução, valor e público/cenários de uso adequados.
- **Recursos/funcionalidades:** síntese das capacidades efetivamente implementadas, sem confundir planos, intenções ou funcionalidades futuras com recursos disponíveis.
- **Requisitos e dependências:** requisitos mínimos e dependências necessárias, com versões quando verificáveis; distinguir o que é obrigatório do que é opcional, quando pertinente.
- **Uso rápido:** pré-requisitos essenciais e instrução ou exemplo mínimo, correto e reproduzível para começar. Instalação, configuração, operação, API, implantação e solução de problemas detalhados devem permanecer na documentação própria.
- **Documentação:** índice curto, com descrição de uma linha e links para RCFs, documentação técnica, documentação de uso e demais documentos existentes e pertinentes. Não criar referências fictícias nem replicar seu conteúdo.
- **Estado e suporte:** limitações relevantes, maturidade/depreciação, canal de suporte, contribuição ou segurança, quando essas informações existirem e forem úteis ao consumidor.
- **Autoria e créditos:** autor principal/primário ou mantenedor responsável, quando identificável; inspirações, agradecimentos e referências técnicas, quando aplicáveis e relevantes.
- **Licença:** identificação fiel à licença efetivamente declarada e link para o arquivo correspondente. Se não houver licença identificada, **NÃO DEVE** sugerir que o projeto é licenciado nem preencher a lacuna por inferência.

Seção sem conteúdo aplicável ou verificável **DEVE** ser omitida, em vez de mantida vazia ou preenchida com texto genérico. Outros tópicos podem ser acrescentados quando forem pertinentes ao escopo ou expressamente solicitados.

### 4. Organização e apresentação visual

- O documento **DEVE** ser elegante, profissional, coeso, fluido, escaneável e organizado em hierarquia lógica, com títulos informativos e linguagem técnica clara.
- **DEVE** priorizar concisão e alta densidade informacional. O README apresenta e encaminha; documentos especializados aprofundam.
- **PODE** utilizar tabelas para metadados, requisitos, compatibilidade ou comparações quando melhorarem a leitura. Não usar tabelas indiscriminadamente.
- **PODE** utilizar ícones Unicode, diagramas, fluxos, infográficos, capturas de tela ou outras ilustrações quando efetivamente facilitarem a compreensão. O uso **DEVE** ser moderado, funcional, atualizado e não decorativo; evitar poluição visual, excesso de emojis e imagens sem finalidade informativa.
- Imagens e telas **DEVEM** ser representativas e pertinentes, possuir texto alternativo descritivo e não expor dados sensíveis. Diagramas **DEVEM** corresponder ao funcionamento real.
- Sumário manual **PODE** ser incluído quando a extensão ou complexidade justificar; não deve ser redundante em documentos curtos.

### 5. Integridade, links e manutenção

- O arquivo de entrada **DEVE** seguir a convenção `README.md` na raiz do repositório, salvo restrição estrutural ou técnica comprovada. Repositórios com organização distinta **DEVEM** preservar o ponto de entrada reconhecido pela plataforma e explicar a exceção quando necessário.
- Links e imagens internos **DEVEM** preferir caminhos relativos, válidos a partir do README. Links externos **DEVEM** apontar para destinos pertinentes e acessíveis.
- Comandos, exemplos, requisitos, versões, funcionalidades, badges e imagens **DEVEM** ser conferidos contra os arquivos, workflows e comportamento reais; instruções de uso **DEVEM** ser testadas quando executáveis.
- O README **DEVE** ser atualizado sempre que mudanças relevantes em funcionalidades, requisitos, dependências, comandos, documentação, workflows, releases, identidade ou status o tornarem desatualizado.
- **É PROIBIDO** inventar contexto, arquitetura, autoria, dependências, compatibilidade, métricas, status, funcionalidades, referências ou caminhos; manter placeholders, links quebrados, badges sem lastro ou conteúdo duplicado sem função.

## Escopo de aplicação e restrições

- Aplicar o padrão a todos os repositórios filhos consumidores, revisando os READMEs existentes e criando ou completando os ausentes conforme o estado real.
- Antes de editar, inspecionar o repositório e suas fontes normativas e técnicas aplicáveis — incluindo `AGENTS.md`, RCFs, documentação, manifestos, workflows, arquivos de licença e configurações existentes. Respeitar a precedência documental e os contratos vigentes.
- A estrutura acima é uma diretriz comum, não um template rígido. Cada README **DEVE** conter o que é aplicável ao respectivo repositório e omitir o que não se aplica. Não presumir que todos tenham interface visual, release, workflow, licença, documentação de usuário, autoria individual ou os mesmos requisitos.
- Não alterar código, arquitetura, workflows, políticas de licença ou funcionalidades apenas para satisfazer o README. Lacunas relevantes devem ser registradas ou encaminhadas ao escopo próprio, sem serem mascaradas.
- Preservar o idioma e as convenções já adotados pelo projeto, salvo determinação normativa superior ou solicitação expressa.

## Critérios de aceite

- [ ] Existe uma norma comum, permanente e rastreável para README, registrada na fonte normativa adequada e aplicável aos repositórios filhos consumidores, sem duplicação desnecessária.
- [ ] Todos os repositórios filhos consumidores foram inspecionados e possuem `README.md` adequado ao seu propósito, ou exceção técnica devidamente justificada.
- [ ] Cada README identifica corretamente o projeto e o papel do repositório, apresenta finalidade, problema, solução, valor, funcionalidades e cenário de uso de forma concisa e factual.
- [ ] Logotipo oficial é utilizado quando existente e disponível; nome oficial não é substituído automaticamente pelo nome do repositório.
- [ ] Badges pertinentes refletem fontes reais e atuais para testes/CI, versão, release, licença e demais indicadores aplicáveis; nenhum indicador inexistente ou enganoso foi introduzido.
- [ ] Requisitos, dependências e instruções mínimas de uso correspondem ao estado real; exemplos executáveis foram validados.
- [ ] RCFs e documentações técnica e de uso existentes estão organizadas em índice sucinto, com links funcionais, sem duplicação de conteúdo extenso.
- [ ] Autoria, inspirações, referências, telas e demais elementos opcionais são incluídos somente quando comprovados e pertinentes.
- [ ] Formatação, tabelas, ícones e recursos visuais favorecem a compreensão sem excesso; links, imagens e textos alternativos foram verificados.
- [ ] Não há afirmações inventadas, placeholders, links quebrados, badges obsoletos, seções vazias ou conteúdo incompatível com o escopo do repositório.
- [ ] O README permite ao leitor compreender rapidamente a utilidade e a adequação do projeto e localizar o caminho para começar ou aprofundar-se.

## Referências de pesquisa

As referências abaixo fundamentam a norma. São guias e modelos de referência, não templates a serem copiados integralmente nem exigências universais. A aplicação deve respeitar o contexto e as evidências de cada repositório.

- [GitHub Docs — About the repository README file](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes): finalidade do README como primeira apresentação; o que o projeto faz, utilidade, início de uso, suporte e responsáveis.
- [Google Style Guide — READMEs](https://google.github.io/styleguide/docguide/READMEs.html): README como resumo curto no nível superior, com finalidade, contatos, status, uso e links para documentação.
- [GDS Way — Writing READMEs](https://gds-way.digital.cabinet-office.gov.uk/manuals/readme-guidance.html) e [GDS README template](https://github.com/alphagov/readme-template): avaliação de utilidade, clareza, limitações, pré-requisitos, início rápido, exemplos testados, suporte e documentação aprofundada.
- [standard-readme — Specification](https://github.com/RichardLitt/standard-readme/blob/main/spec.md): referência de organização para título, badges, descrição, instalação, uso, mantenedores, créditos, contribuição e licença; seções opcionais não aplicáveis podem ser omitidas.
- [GitHub Docs — Adding a workflow status badge](https://docs.github.com/en/actions/how-tos/monitor-workflows/add-a-status-badge): origem e configuração de badges de status de workflows.
- [GitHub Docs — Relative links and image paths in Markdown](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax): links e imagens relativos e uso de texto alternativo.
- [GitHub Docs — Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository): identificação e localização da licença; não presumir licenciamento na ausência de licença declarada.

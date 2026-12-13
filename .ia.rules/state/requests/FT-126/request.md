https://github.com/Axiotrel/agents.md/issues/18

Padronizar permanentemente o modus operandi de edição o `README.md` dos repositórios filhos consumidores

# [Governança] Padronizar a estrutura modular e o ciclo de vida do RCF nos repositórios filhos consumidores

## Contexto

As diretrizes existentes de `AGENTS.md` e do próprio RCF permanecem como referências normativas para criação, edição e manutenção. Esta issue **não as substitui, não altera sua precedência nem reabre decisões já estabelecidas**: complementa-as para padronizar a organização do RCF e o mecanismo pelo qual seu planejamento, criação, evolução e manutenção são conduzidos nos repositórios filhos consumidores.

A padronização DEVE fortalecer a consistência, a rastreabilidade e a retrocompatibilidade entre os repositórios, sem impor estruturas incompatíveis com suas necessidades técnicas ou interferir em arquivos, diretórios e mecanismos canônicos de execução de cada projeto.

## Objetivo

Estabelecer um padrão permanente que:

- mantenha o RCF modular, centralizado, contextualizado, rastreável e navegável;
- centralize as instruções e os procedimentos de planejamento, criação, edição, evolução e manutenção do RCF em um mecanismo operacional especializado;
- permita que esse mecanismo seja descoberto, lido e executado **somente quando a tarefa efetivamente envolver o ciclo de vida do RCF**, inclusive por `localworker`, desde que compatível com suas capacidades reais;
- evite duplicação de instruções e consumo permanente e desnecessário de contexto;
- preserve integralmente o conteúdo normativo do RCF e as particularidades tecnicamente justificadas de cada repositório.

## Requisitos normativos

### 1. Organização e localização

1. **Ponto de entrada:** o RCF DEVE permanecer acessível, por padrão, no root do repositório, por meio de `RCF.md`. Outro local somente PODE ser adotado quando houver necessidade técnica concreta, que DEVE ser registrada no próprio ponto de entrada ou na documentação normativa pertinente.

2. **Índice canônico:** `RCF.md` DEVE funcionar como índice e visão geral do RCF completo, identificando seus componentes, respectivos propósitos e links de acesso. NÃO DEVE duplicar desnecessariamente o conteúdo integral dos módulos.

3. **Diretório único:** os componentes do RCF DEVEM ficar agrupados em um único diretório no root. Adota-se `_RCF/` como nome padrão. `.RCF/` ou outro nome PODE ser adotado quando houver justificativa técnica ou melhor adequação comprovável ao repositório; o desvio DEVE ser explícito e o `RCF.md` DEVE apontar para o local efetivo.

4. **Modularização:** o RCF DEVE ser distribuído em arquivos distintos, organizados por assunto, responsabilidade ou domínio normativo. Os arquivos DEVEM ter nomes contextuais, claros e estáveis. A divisão DEVE facilitar consulta e manutenção, sem fragmentação arbitrária, perda de contexto ou dispersão de regras correlatas.

5. **Centralização:** salvo exceção técnica documentada, os componentes normativos do RCF NÃO DEVEM ficar espalhados pelo root ou por diretórios alheios à estrutura definida. Arquivos auxiliares não normativos NÃO DEVEM ser classificados como componentes do RCF sem necessidade.

6. **Integridade do índice:** toda inclusão, remoção, renomeação ou movimentação de módulo DEVE ser acompanhada da atualização do `RCF.md` e de todas as referências internas afetadas. O índice DEVE permitir localizar os componentes aplicáveis sem depender de conhecimento prévio da estrutura.

### 2. Governança operacional e carregamento sob demanda

7. **Mecanismo especializado:** cada repositório filho consumidor DEVE possuir, ou referenciar de forma inequívoca, um mecanismo operacional canônico para planejar, criar, editar, evoluir e manter o RCF. Esse mecanismo PODE assumir a forma de cenário, `skill` ou outro recurso superior já suportado pelo ambiente de execução. A escolha DEVE considerar a arquitetura real de instruções, descoberta, carregamento e execução do repositório; NÃO DEVE pressupor recursos ou comportamentos não comprovados.

8. **Centralização do modus operandi:** todas as instruções operacionais, etapas, critérios, verificações e procedimentos específicos do ciclo de vida do RCF DEVEM permanecer centralizados nesse mecanismo. NÃO DEVEM ser fragmentados ou reproduzidos redundantemente em `AGENTS.md`, prompts avulsos ou documentos paralelos. Regras normativas pertencentes ao próprio RCF permanecem em seus módulos; o mecanismo operacional DEVE orientar sua consulta e manutenção, sem substituí-las ou duplicá-las.

9. **Roteamento por `AGENTS.md`:** `AGENTS.md` DEVE declarar de forma concisa e inequívoca quando e como acionar o mecanismo especializado, apontando para sua localização ou forma de descoberta. Deve atuar como ponto de roteamento, sem incorporar permanentemente todo o procedimento de manutenção do RCF ao contexto geral.

10. **Ativação estritamente condicional:** o mecanismo especializado DEVE ser lido e aplicado quando, e somente quando, a tarefa envolver efetivamente o planejamento, a criação, a edição, a evolução, a reorganização ou a manutenção do RCF, inclusive de sua estrutura, módulos, referências ou conformidade normativa. A mera menção incidental ao RCF, sem relação operacional com ele, NÃO DEVE provocar seu carregamento.

11. **Compatibilidade com `localworker`:** o mecanismo DEVE ser acessível e executável por `localworker` e pelos demais executores previstos no repositório, conforme as capacidades efetivamente disponíveis. A implementação DEVE verificar os meios reais de descoberta, leitura e invocação desses agentes. NÃO DEVE declarar compatibilidade sem comprovação nem depender exclusivamente de um recurso indisponível ao executor-alvo. Havendo limitação técnica, DEVE adotar o mecanismo compatível mais próximo e documentar objetivamente a limitação e a solução aplicada.

12. **Eficiência de contexto:** as instruções gerais carregadas continuamente DEVEM limitar-se ao necessário para identificar o gatilho, encaminhar a tarefa e indicar o mecanismo especializado. O conteúdo operacional detalhado DEVE permanecer sob demanda. É vedado carregar ou replicar integralmente esse conteúdo em todo contexto de execução sem necessidade.

### 3. Procedimento e integridade das alterações

13. **Inspeção prévia:** antes de planejar ou alterar o RCF, o executor DEVE seguir o mecanismo especializado e inspecionar `AGENTS.md`, `RCF.md`, os módulos existentes e as referências normativas pertinentes. DEVE identificar precedências, dependências, restrições e particularidades do repositório. Lacunas ou conflitos materiais NÃO DEVEM ser resolvidos por suposição.

14. **Manutenção consistente:** alterações normativas DEVEM ser realizadas no módulo responsável pelo assunto, evitando duplicação de regras. Quando uma mudança afetar outros módulos, o executor DEVE revisar e atualizar as referências e dependências correspondentes.

15. **Preservação e compatibilidade:** modularização, reorganização ou migração NÃO DEVEM suprimir, enfraquecer, contradizer ou alterar silenciosamente o significado de normas existentes. A convenção comum DEVE ser preservada entre os repositórios consumidores, admitindo adaptações locais somente quando justificadas pelo contexto técnico do projeto.

16. **Não interferência:** a organização do RCF e seu mecanismo operacional NÃO DEVEM ocupar, renomear ou alterar arquivos, diretórios, comandos ou mecanismos canônicos de execução do projeto, salvo quando isso for indispensável, tecnicamente justificado e compatível com as normas de maior precedência.

17. **Exceções:** qualquer desvio do padrão DEVE indicar a necessidade concreta que o motivou, seu alcance e a localização efetiva dos componentes ou mecanismos. A exceção DEVE ser mínima e NÃO DEVE comprometer a identificação, a integridade, a navegabilidade ou a manutenção do RCF.

## Critérios de aceite

- [ ] Cada repositório filho consumidor possui `RCF.md` no root, salvo exceção técnica explícita e documentada.
- [ ] O RCF está modularizado em arquivos contextualmente nomeados, agrupados em um único diretório no root, adotando `_RCF/` por padrão ou justificando outra denominação/localização.
- [ ] `RCF.md` apresenta o RCF e funciona como índice completo e funcional de seus módulos.
- [ ] Cada repositório possui ou referencia um mecanismo operacional canônico que centraliza planejamento, criação, edição, evolução e manutenção do RCF.
- [ ] `AGENTS.md` identifica o gatilho e encaminha ao mecanismo especializado, sem duplicar seu conteúdo operacional detalhado.
- [ ] O mecanismo é carregado e aplicado somente nas tarefas efetivamente relacionadas ao ciclo de vida do RCF; tarefas sem relação operacional não carregam esse conteúdo.
- [ ] A descoberta, leitura e execução pelo `localworker` e pelos demais executores previstos foram verificadas conforme suas capacidades reais; limitações estão explicitadas e possuem solução compatível.
- [ ] O contexto geral não carrega permanentemente procedimentos detalhados do RCF nem mantém cópias redundantes deles.
- [ ] Não há módulos normativos dispersos, órfãos, links quebrados ou referências desatualizadas, salvo exceções documentadas.
- [ ] A edição e a reorganização preservam o conteúdo normativo, sua precedência, rastreabilidade e compatibilidade com as particularidades do repositório.
- [ ] A estrutura e o mecanismo adotados não interferem indevidamente nos mecanismos canônicos de execução do projeto.
- [ ] Normativos especificos de criação, edição e manteção de readme.md (seja cenário ou outro) somente carregados e copuam contexto quando ´necessário - havendo real necessidade - por meio de rotas.
- [ ] As diretrizes existentes de `AGENTS.md` e do RCF permanecem vigentes; esta padronização atua como complemento, sem regressão ou enfraquecimento.

## Resultado esperado

Um padrão permanente, comum e verificável para estruturar e manter o RCF nos repositórios filhos consumidores: `RCF.md` como ponto de entrada e índice; módulos contextuais reunidos em um único diretório; e um mecanismo operacional especializado, centralizado, descoberto por `AGENTS.md` e ativado estritamente sob demanda, inclusive por `localworker` quando tecnicamente suportado. A solução DEVE preservar a integridade normativa, a retrocompatibilidade, a autonomia técnica dos projetos e a eficiência de contexto.


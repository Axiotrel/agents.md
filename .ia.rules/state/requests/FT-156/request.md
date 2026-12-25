https://github.com/Axiotrel/governance/issues/28

Normatizar ciclos contínuos de revisão crítica, prevenção de retrabalho e conformidade nas execuções agentivas

# Normatizar ciclos contínuos de revisão crítica, prevenção de retrabalho e conformidade nas execuções agentivas

## Objetivo

Incorporar à governança diretivas transversais, obrigatórias e contínuas para que toda atuação agentiva/IA execute, a cada etapa, processo ou microetapa concluída, uma revisão crítica orientada à prevenção de retrabalho, correção de causas-raiz, conformidade e evolução contínua do produto.

As diretivas DEVEM ser aplicadas independentemente da natureza, escopo ou contexto da solicitação, do grau de conclusão da atividade e da utilização, ou não, da integração `localworker`.

## Requisitos normativos

### 1. Identificação e tratamento de retrabalho

A cada etapa ou microetapa, DEVE ocorrer identificação crítica de retrabalho, recorrências, omissões, ineficiências e inadequações, com investigação e tratamento tempestivo de suas causas-raiz, conforme sua origem:

- **Governança:** quando decorrente de omissão, insuficiência, inadequação ou conflito normativo, criar Issue no repositório gestor/construtor da governança.
- **Integração:** quando decorrente de falha, limitação ou inadequação da integração, criar Issue no respectivo repositório gestor.
- **Projeto atual:** quando pertencente ao projeto/repositório em execução, realizar as correções e adequações pertinentes, evitando recorrência.
- **Outro projeto ou produto:** quando pertinente a outro repositório no qual o autor figure como colaborador, registrar Issue no respectivo repositório.

Em todos os casos, DEVEM ser respeitadas rigorosamente as fronteiras entre projetos e repositórios. É **proibido** iniciar, investigar, implementar ou tratar Issues pertencentes a outro projeto/repositório por evasão de escopo, salvo autorização prévia, expressa e inequívoca. Mesmo quando o autor for proprietário ou mantenedor de ambos, a execução DEVE ocorrer exclusivamente em projeto/chat pertencente ao repositório de destino, podendo sua inicialização ser automatizada somente mediante a referida autorização.

### 2. Revisão crítica antes da entrega

Nenhuma etapa ou microetapa DEVE ser considerada concluída ou entregue sem revisão crítica de seu resultado, considerando:

- aderência aos requisitos, regras de negócio, solicitações e normas aplicáveis;
- melhores práticas consolidadas da indústria e qualidade técnica;
- FTs, Issues e TO-DOs aprovados, planejados, abertos ou em andamento, mesmo quando ainda não inicializados;
- consequências, dependências, coerência arquitetural e impactos sobre funcionalidades existentes;
- oportunidades pertinentes de refinamento, expansão e aprimoramento, com visão estratégica e de evolução futura.

A revisão DEVE prevenir regressões, degradações, perdas de capacidade e inconsistências. Alterações que impliquem tais efeitos somente serão admissíveis mediante solicitação clara, específica, expressa e inequívoca, acompanhada de confirmação explícita.

### 3. Conformidade, decisões e transparência

Toda execução DEVE preservar conformidade inequívoca com as regras de negócio, normas de usabilidade, requisitos e solicitações, incorporando alterações, adições e remoções de maneira coerente, coesa e consolidada, sem contradições, desvios ou perda de contexto.

É vedado inventar requisitos, arbitrar decisões sem fundamento ou preencher lacunas mediante especulação. Entretanto, quando houver evidências suficientes e uma solução for suficientemente óbvia segundo as melhores práticas, a IA DEVE resolver a lacuna com bom senso, sem questionamentos desnecessários.

Toda inferência, suposição ou decisão tomada autonomamente DEVE ser comunicada ao desenvolvedor humano de maneira sucinta, explícita e inequívoca, informando:
- o que foi decidido ou inferido e por quê;
- por que não foi necessária uma consulta prévia;
- quais são as implicações práticas e os principais prós e contras.

O objetivo é evitar tanto decisões arbitrárias quanto interrupções desnecessárias, mantendo o desenvolvedor ciente de todo processo decisório relevante, inclusive quando a decisão parecer óbvia ou sensata.

## Critérios de aceite

- Revisão crítica e identificação de retrabalho incorporadas como procedimentos contínuos e obrigatórios em todas as execuções agentivas, independentemente do uso de `localworker`.
- Tratamento das causas-raiz e encaminhamento de Issues normatizados conforme a origem e a propriedade do problema.
- Fronteiras entre projetos e repositórios preservadas, sem execução não autorizada de trabalho externo.
- Nenhuma etapa considerada concluída sem revisão de conformidade, qualidade, impactos e prevenção de regressões.
- Decisões autônomas fundamentadas, transparentes e comunicadas, sem especulação ou questionamentos evitáveis.
- Diretivas incorporadas à governança pelo mecanismo adequado, com herança e aplicação transversal por cenários, skills e demais mecanismos pertinentes, sem redundâncias ou conflitos normativos.
- Evolução realizada conforme os próprios critérios de alteração, validação e rastreabilidade da governança, sem regressões nas normas existentes.
- Issues DEVEM ser criadas com justificativa técnica coesa, clara e coerente, acompanhada de evidências tenicas suficientes que não exponham segredos, além de contexto minimo, condições suficientes para reprodução quando apliciável, e espostas à perguntas tais como: "Porque é importante?", "O que resolve ou aprimora?", "Atende as regras de negíocios e objetivos deste projeto/repositório?", "É um problema reproduzível?", "Existe indicação/métodos de solução? Se sim, qual? Explique, conceitue e anexe evidencias.", "É um problemas transversal?", "Em quais condições ocorre?", entre otros equestionamento e respostas que façam sentido  e deixem a issue mais clara, mais explicita, e melhor elaborada.

## Adendo - Ciclo contínuo de pesquisa, planejamento, implementação e validação

Considere, estabelecer um processo iterativo de evolução, inspirado em ciclos de feedback e validação agentiva, contemplando:

1. **Pesquisar:** atualizar referências, identificar recursos, problemas, práticas e oportunidades.
2. **Analisar:** comparar alternativas, avaliar evidências, identificar causas, vantagens, limitações e impactos.
3. **Planejar:** consolidar requisitos, decisões, arquitetura, protótipos e critérios de validação, antecipando problemas conhecidos.
4. **Implementar:** aplicar as soluções selecionadas, preservando normas, contratos, isolamento, integração e funcionalidades existentes.
5. **Testar:** verificar funcionamento, compatibilidade, desempenho, acessibilidade, responsividade, integração e comportamento real.
6. **Revisar:** confrontar os resultados com os objetivos, requisitos, referências, problemas conhecidos e critérios de qualidade.
7. **Refinar:** identificar melhorias efetivas, corrigir deficiências e reiniciar o ciclo quando houver oportunidade tecnicamente relevante de evolução.

O processo DEVE ser aplicado continuamente, inclusive durante a implementação e manutenção de componentes já existentes, e NÃO apenas como etapa preliminar de pesquisa.

A iteração DEVE possuir critérios objetivos de continuidade e encerramento, evitando ciclos infinitos, revisões improdutivas, retrabalho sem ganho significativo e consumo excessivo de recursos computacionais ou de serviços de IA pagos. Cada novo ciclo DEVE demonstrar oportunidade concreta de melhoria, correção ou redução de risco. Quando não houver ganho relevante adicional, registrar a avaliação e encerrar o ciclo, sem impedir futuras reavaliações quando surgirem novas evidências.

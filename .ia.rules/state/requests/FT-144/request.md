https://github.com/Axiotrel/governance/issues/23

[AGENTS] Separar a montagem de releases do consumidor da montagem da fonte da Norma

## Contexto
Um produto distribui artefatos próprios e consome a Norma instalada. Sua raiz não contém as fontes usadas para construir a própria Norma.

## Lacuna
O ensaio valida a versão, mas a preparação real pode enviar um commit antes de descobrir que o empacotador exige o manifesto e a matriz de fontes da Norma. A verificação remota também espera o arquivo da Norma.

## Condições
Perfil consumidor com pacote próprio, versão explícita e hooks locais. O atualizador confirma a versão instalada. O ensaio termina sem exercitar a seleção do empacotador.

## Proposta
Resolver o perfil antes de escrever ou enviar commits. No consumidor, usar os contratos oficiais do produto para gerar e conferir pacote, anexos e documentação. Preservar a montagem da Norma em sua raiz construtora. Compartilhar a seleção e as verificações com o ensaio.

## Reutilização
Aplica-se aos consumidores de diferentes linguagens e destinos de distribuição que usam o ciclo de release herdado.

## Referência
Versão v0.1.21. Conferência do ensaio com versão explícita e inspeção da ordem de preparação, montagem e verificação remota. Sem publicação de teste.

## Impacto
O consumidor não consegue comprovar a entrega pelo fluxo comum e pode ficar com uma preparação remota incompleta.

## Aceite
Exercitar um consumidor sem fontes da Norma e o construtor da Norma. O ensaio deve validar os artefatos de cada perfil sem alterar o Git. Uma configuração ausente deve impedir o primeiro efeito remoto. A retomada deve preservar os artefatos já verificados e conferir a associação entre versão, commit, tag e arquivos publicados.

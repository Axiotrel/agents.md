https://github.com/Axiotrel/agents.md/issues/24

Supervisor — prevenir consultas repetidas e recusas evitáveis no despacho persistente

## Contexto e lacuna
Na v0.1.21 o Supervisor proíbe polling e deve reconciliar um repasse incompleto. Falta uma regra verificável de parada por job e turno após a reconciliação, com distinção entre ação nova, consulta solicitada e espera mecânica. O preparo anterior ao despacho também não previne erros recorrentes no contrato anunciado.

## Condições e impacto
Amostra de 283 jobs distintos em 14–20/12 pelos horários dos registros. Encontramos 615 local_status aceitos, até 29 no mesmo turno e job. Das 40 recusas MCP, 7 envolveram UUID de fila e 8 excederam o limite da justificativa de revisão. Frequência não prova sozinha custo pago ou ausência de ação nova. Há risco de desperdício e atraso do repasse.

## Proposta e reutilização
No contrato comum do Supervisor, distinguir espera persistente de reconciliação autorizada, impedir sondagem por IA paga, orientar uso da chave estável emitida pelo provedor e conferência prévia dos limites e combinações anunciados pelo MCP. Preservar intervenções humanas, pausa, consentimento, recuperação por evento e validação de efeito incerto. Aplicável a múltiplos consumidores, sem acoplar serviço ou caminho privado à norma.

## Referência sanitizada e aceite
Axiotrel/revezorai, FT-RESILIENCIA-LOCAL, base 60005e8. Testes positivos e negativos para repasse pendente, reconciliação já realizada, evento terminal, parada humana, parâmetros inválidos e verificação sem polling. Não exigir consulta paga para retomada.


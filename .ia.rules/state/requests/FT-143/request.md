https://github.com/Axiotrel/governance/issues/22

Normatizar e estabelecer diretrizes de UX/UI e prototipação agnóstico com Figma ou outro equivalente e superior

# Normatizar e estabelecer diretrizes de UX/UI e prototipação agnóstico com Figma ou outro equivalente e superior

Ser agnóstico.
Regras/normatização DEVE ser lidadas/analizadas e consumir contexto apenas e tão somente quando houver necessidade, por via de roteamento adequado.

## Objetivo

Estabelecer uma normatização consistente para criação, evolução e prototipação de interfaces UI/UX utilizando **Figma** (ou outro equivalente e superior), de forma agnóstica de produto/projeto, podendo ser especializada no cenário/produto deste repositório ou estruturada como referência reutilizável por múltiplos projetos e consumidores, conforme a finalidade, a arquitetura e a governança existente.

A normatização DEVE orientar tanto o planejamento e a prototipação quanto sua eventual implementação, respeitando as tecnologias, ferramentas, bibliotecas, linguagens, recursos e ambientes de desenvolvimento já adotados, bem como alternativas potencialmente compatíveis e vantajosas.

## 1. Governança e organização

- Inspecionar a governança existente e determinar o local normativo mais apropriado — cenário, skill, regras, metas ou estrutura equivalente — considerando o objetivo e o alcance da normatização.
- Distinguir diretrizes genéricas e reutilizáveis de requisitos específicos do produto ou cenário, evitando acoplamento e duplicação desnecessários.
- A prototipação DEVE possuir estrutura própria, organizada, adequadamente nomeada e aninhada, conforme os padrões de governança.
- Sua localização NÃO DEVE conflitar com a estrutura do repositório consumidor, ocupar diretórios reservados ou interferir em suas convenções e funcionalidades.
- Caso já exista prototipação, avaliar sua estrutura e continuidade; caso não exista, criá-la.

## 2. Fundamentação técnica e adequação ao projeto

Pesquisar e incorporar as melhores práticas atuais de mercado em UX/UI, prototipação e organização de interfaces, aplicando-as criticamente ao contexto e às necessidades reais do projeto.

Avaliar bibliotecas, linguagens, tecnologias, ferramentas, recursos e características do ambiente de desenvolvimento, considerando tanto as escolhas já normatizadas quanto alternativas disponíveis que possam integrá-las ou complementá-las. NÃO introduzir dependências, tecnologias ou soluções arbitrárias, nem desconsiderar padrões já estabelecidos sem fundamentação.

As decisões DEVEM priorizar compatibilidade, coesão, reutilização, manutenibilidade, resiliência e adequação funcional, distinguindo necessidades específicas de oportunidades de generalização.

## 3. Diretrizes de UX/UI e identidade visual

A prototipação e as interfaces DEVEM observar, de forma integrada:

- **Organização e clareza:** disposição estrutural coesa, intuitiva, fluida, limpa e profissional, com hierarquia visual evidente e navegação compreensível.
- **Minimalismo funcional:** reduzir poluição visual e elementos desnecessários sem simplificar excessivamente, comprimir ou ocultar funcionalidades de maneira que prejudique sua descoberta, compreensão ou utilização.
- **Estilização e identidade:** paleta de cores harmoniosa, tematização clara e escura, iconização consistente e utilização criteriosa de sombras, linhas, contornos e demais elementos visuais, adequados à natureza do projeto.
- **Tipografia e interação:** textos legíveis; botões, ícones e demais elementos interativos com dimensões apropriadas, inclusive para toque por dedos; posicionamento, espaçamento e alinhamento adequados, tanto horizontal quanto verticalmente, inclusive na relação entre ícones, textos e respectivas células.
- **Densidade e disposição:** utilizar dimensões e agrupamentos flexíveis para otimizar o espaço e proporcionar fluidez. Quando conveniente, empregar menus hierárquicos ou múltiplos, agrupamentos e barras de ferramentas retráteis ou contraíveis, sem comprometer a descoberta e o acesso aos recursos.
- **Responsividade:** contemplar integralmente mobile, desktop e tablet, com layouts e modos de interação adequados a cada cenário. A adaptação de apresentação NÃO DEVE implicar omissão ou perda de opções, recursos ou funcionalidades; quando necessário, estes DEVEM ser reorganizados, agrupados, contextualizados ou disponibilizados por mecanismos equivalentes ou superiores.

## 4. Comunicação e orientação contextual

Os textos da interface DEVEM ser claros, coesos, eloquentes, suficientemente simples e diretos, evitando ambiguidades e explicações desnecessariamente extensas.

Tooltips, hints e explicações complementares DEVEM estar previstos no planejamento da interface, permanecendo ocultos por padrão e disponíveis sob demanda para esclarecer, exemplificar ou contextualizar funcionalidades, ações, condições, problemas, consequências e demais elementos que necessitem de orientação.

Sua forma de apresentação, mecanismo de acionamento e disposição DEVEM ser planejados previamente, de maneira consistente e integrada ao fluxo de utilização, evitando poluição visual e interrupções desnecessárias.

A ausência de explicações permanentemente visíveis NÃO DEVE comprometer a compreensão, a intuitividade ou a descoberta dos recursos.

## 5. Planejamento, prototipação e validação

- Planejar a estrutura, a navegação, os componentes, os estados, as interações, os comportamentos responsivos, a tematização e os mecanismos de orientação antes de consolidar a prototipação.
- Criar ou evoluir a prototipação no Figma, mantendo organização, hierarquia, consistência visual e correspondência com as diretrizes normativas.
- Considerar os recursos e as limitações das tecnologias e ferramentas efetivamente disponíveis no projeto, evitando protótipos que pressuponham capacidades não demonstradas.
- Validar a coerência entre os cenários de utilização, a organização visual, os fluxos de interação, a responsividade e a acessibilidade prática dos controles.
- Identificar e corrigir inconsistências de UX/UI sem descaracterizar funcionalidades ou reduzir a capacidade operacional da interface.

## Critérios de aceite

- [ ] A normatização está incorporada à estrutura de governança apropriada, com escopo específico ou reutilizável fundamentado no contexto real do repositório.
- [ ] A prototipação no Figma possui estrutura organizada, adequadamente nomeada e compatível com a governança, sem conflitos com a estrutura reservada do consumidor.
- [ ] As diretrizes consideram as tecnologias, ferramentas, bibliotecas e linguagens normatizadas e avaliam alternativas potencialmente integráveis.
- [ ] A identidade visual, a hierarquia, a iconização, a paleta de cores e a tematização clara/escura apresentam consistência.
- [ ] A interface mantém minimalismo sem reducionismo funcional ou prejuízo à intuitividade.
- [ ] Os elementos interativos apresentam dimensões, legibilidade, posicionamento e alinhamento adequados.
- [ ] Os mecanismos de organização e condensação de opções são utilizados quando pertinentes, sem comprometer a descoberta ou o acesso aos recursos.
- [ ] Mobile, desktop e tablet contemplam integralmente as funcionalidades, com adaptações apropriadas a cada formato.
- [ ] Tooltips, hints e explicações contextuais estão planejados e disponíveis sob demanda, sem poluição visual.
- [ ] Os fluxos, componentes, estados e comportamentos relevantes estão representados e coerentes na prototipação.
- [ ] As decisões e diretrizes adotadas são compatíveis com a governança e com o contexto técnico efetivamente identificado.

**Resultado esperado:** uma normatização consistente, fundamentada, aplicável e rastreável de UX/UI, acompanhada de prototipação estruturada no Figma, capaz de orientar a criação e a evolução de interfaces elegantes, intuitivas, responsivas, funcionais e profissionalmente organizadas, sem acoplamento indevido ou perda de recursos.

https://github.com/Axiotrel/governance/issues/29

Normatizar o uso seletivo e otimizado de bibliotecas de componentes e ícones na prototipação e implementação de interfaces Web

# Normatizar o uso seletivo e otimizado de bibliotecas de componentes e ícones na prototipação e implementação de interfaces Web

## Objetivo

Incorporar à governança, no cenário, skill ou mecanismo apropriado ao desenvolvimento, prototipação e implementação de WebApps, webpages e produtos análogos, diretivas transversais que estabeleçam o uso **obrigatório, por padrão, e na extensão estritamente necessária** das bibliotecas e sistemas visuais relacionados nesta Issue, tanto como referência para a prototipação quanto como base efetiva da implementação de produção.

O objetivo é aproveitar componentes, templates, padrões visuais, recursos e ícones existentes, selecionando e combinando aqueles que melhor atendam à identidade visual, ao estilo e aos requisitos do produto, sem incorporar indiscriminadamente bibliotecas inteiras ou recursos não utilizados.

É importante que a normatização seja explícita, inequivoca, rigorosa, incisivamente forte e expressa, evitanto divagações e devaneios agentivos/IA.

## 1. Bibliotecas e referências normativas

A prototipação e a implementação DEVEM utilizar, por padrão, isolada ou conjuntamente, as seguintes referências sempre primando por agnosticimos e layouts profissionais, elegantes, bonitos, atranetes, sofisticados e aderentes ao proposito, tema e conceitos de cada repositório consumidor:

**Componentes, sistemas de design e interfaces:**
- Web Awesome, incluindo seus componentes e ícones;
- Adobe Spectrum;
- Microsoft Fluent (como última opção);
- Material Design 3;
- Tailwind UI;
- DaisyUI;
- zagjs (zagjs.com);
- Shoelace.

**Ícones:**
- Font Awesome;
- Lucide;
- Tabler Icons;
- Phosphor Icons;
- Heroicons;
- Bootstrap Icons.

Essas referências DEVEM constituir o conjunto padrão para seleção de templates, componentes, padrões, estilos e assets. A utilização de uma ou várias delas, individualmente ou em conjunto, DEVE ser determinada pela melhor adequação visual e funcional ao produto, sem obrigatoriedade de adotar integralmente qualquer biblioteca.

A utilização de alternativas ou a não utilização de determinada referência somente será admitida mediante solicitação explícita em contrário ou justificativa técnica plausível, devidamente fundamentada.

## 2. Prototipação e implementação obrigatoriamente alinhadas

- A prototipação de qualquer produto Web DEVE utilizar os templates, componentes, padrões visuais e recursos mais adequados das referências estabelecidas, em vez de reconstruir arbitrariamente elementos já disponibilizados por elas.
- A implementação de produção DEVE utilizar efetivamente os componentes e assets selecionados dessas bibliotecas, mantendo correspondência entre o protótipo e o produto implementado.
- É permitido combinar componentes, padrões e ícones de diferentes bibliotecas no mesmo produto, selecionando individualmente os elementos que melhor integrem sua identidade visual, estilo, funcionalidade e experiência de uso.
- A escolha NÃO DEVE ficar restrita a uma única biblioteca quando a combinação de referências produzir resultado visual ou funcional superior.
- A adoção dessas referências DEVE acelerar o desenvolvimento, reduzir implementação própria e favorecer consistência, qualidade visual e reutilização, sem impor uniformidade estética ou descaracterizar o produto.

## 3. Coexistência, isolamento e interoperabilidade

As bibliotecas e seus respectivos componentes, estilos, ícones e recursos DEVEM coexistir no mesmo projeto, repositório e produto sem interferência mútua.

A implementação DEVE garantir:
- Isolamento de estilos, seletores, variáveis, tokens, nomenclaturas, componentes e demais elementos suscetíveis a conflitos.
- Ausência de colisões, vazamento de estilos, interferências de herança ou alterações involuntárias no comportamento de componentes de outras bibliotecas.
- Compatibilidade entre componentes e assets selecionados, inclusive quando provenientes de sistemas de design distintos.
- Possibilidade de utilizar, substituir, combinar ou remover individualmente os recursos adotados, sem comprometer os demais.
- Preservação da identidade visual, da consistência e do funcionamento do produto, independentemente da combinação de bibliotecas escolhida.

## 4. Otimização obrigatória e incorporação mínima de recursos

A utilização das bibliotecas DEVE ser agressivamente otimizada, incorporando ao produto publicado ou released **apenas e tão somente os componentes, ícones, assets, estilos, dependências e trechos de código efetivamente utilizados**.

- É permitido incluir bibliotecas completas no repositório e utilizá-las integralmente em tempo de desenvolvimento, prototipação ou compilação.
- Entretanto, o produto final NÃO DEVE distribuir a biblioteca inteira quando apenas parte dela for utilizada.
- O processo de build, compilação ou transpilação DEVE eliminar automaticamente recursos, componentes, ícones, estilos, dependências e códigos não utilizados, ou aplicar mecanismo tecnicamente equivalente que assegure o mesmo resultado.
- A seleção DEVE alcançar tanto os assets visuais quanto o código e seus equivalentes compilados ou transpilados, incluindo CSS, JavaScript, fontes, imagens e demais recursos.
- NÃO DEVE haver aumento desnecessário do tamanho dos artefatos, tráfego de rede, carga de processamento, consumo de memória ou tempo de carregamento em decorrência da adoção dessas bibliotecas.
- A otimização NÃO DEVE comprometer funcionamento, fidelidade visual, acessibilidade, compatibilidade ou recursos efetivamente utilizados.

A simples inclusão de uma biblioteca no repositório ou no ambiente de compilação NÃO autoriza distribuir seus recursos não utilizados no produto final.

## Critérios de aceite

- Diretivas incorporadas à governança no mecanismo apropriado, com aplicação transversal a projetos WebApp, webpages e produtos análogos.
- As bibliotecas e referências relacionadas constituem o padrão obrigatório de consulta e utilização na prototipação e implementação, ressalvadas as exceções expressamente previstas.
- A prototipação utiliza os templates e componentes mais adequados das referências, e a implementação reproduz efetivamente a seleção aprovada.
- A combinação de diferentes bibliotecas é permitida e normatizada, com coexistência, isolamento e ausência de interferências.
- Somente código, componentes, ícones, assets e dependências efetivamente utilizados integram os artefatos publicados ou released.
- O processo de compilação elimina recursos não utilizados, sem aumento desnecessário de tamanho, tráfego, processamento ou memória.
- As diretivas preservam a liberdade de composição visual e funcional, sem impor adoção integral ou exclusividade de uma biblioteca.
- A governança garante aplicação, rastreabilidade e observância dessas normas por desenvolvedores e agentes de IA, sem redundâncias ou conflitos normativos.

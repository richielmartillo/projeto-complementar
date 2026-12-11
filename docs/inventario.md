# Inventário dos repositórios de origem

Auditoria feita em 11/12/2026. A lista foi obtida com a API de repositórios públicos de `richielmartillo`, usando paginação; foram encontrados 75 repositórios, incluindo o destino, portanto 74 repositórios de origem. Para cada um, foram consultados metadados, README (quando existente), árvore completa de arquivos e linguagens reportadas pelo GitHub. Os candidatos a demonstração também foram clonados em modo somente leitura e tiveram seus pontos de entrada/configurações relevantes examinados. Nenhum repositório de origem foi alterado.

“Tecnologias” registra linguagens reportadas pelo GitHub e, quando verificados em README ou configuração, frameworks/ferramentas relevantes. Um repositório sem linguagem reportada não é tratado como se tivesse uma tecnologia presumida.

| Repositório de origem | Finalidade verificada | Tecnologias verificadas | Decisão e motivo |
|---|---|---|---|
| [aula-cinco-git](https://github.com/richielmartillo/aula-cinco-git) | Exercício introdutório de Git com página HTML. | HTML | Excluído: exercício estático sem funcionalidade independente. |
| [aula-git-ebac](https://github.com/richielmartillo/aula-git-ebac) | Instruções para editar e versionar um arquivo de dados do aluno. | Texto/Markdown | Excluído: atividade de Git, não uma aplicação. |
| [aula-html-ebac](https://github.com/richielmartillo/aula-html-ebac) | Página de demonstração de HTML e CSS para aula. | HTML, CSS | Excluído: material estático sem ferramenta interativa própria. |
| [automacao-gherkin-ebac](https://github.com/richielmartillo/automacao-gherkin-ebac) | Cenários BDD de automação para curso de testes. | Gherkin | Excluído: foco principal em testes. |
| [bdd-calculator-behave](https://github.com/richielmartillo/bdd-calculator-behave) | Cenários de soma para demonstração de BDD. | Python, Gherkin, Behave | Excluído: exemplo de testes, sem aplicação de calculadora independente. |
| [c-Matrix](https://github.com/richielmartillo/c-Matrix) | Efeito de caracteres “Matrix” no terminal. | C++ | Excluído: efeito de terminal, sem utilidade de aplicação no portal estático. |
| [cadastroBatman](https://github.com/richielmartillo/cadastroBatman) | CRUD de produtos sobre SQLite, servido por API Express. | JavaScript, HTML, Node.js, Express, SQLite | **Incluído:** demonstração local do CRUD; não depende do servidor original. |
| [calculadora-imc](https://github.com/richielmartillo/calculadora-imc) | README ausente; código HTML/CSS/JavaScript implementa calculadora de IMC com classificação. | JavaScript, HTML, CSS | **Incluído:** demonstração interativa baseada no cálculo original, com validação melhorada. |
| [ci-cd-teste-exemplo-ui-1-jenkins](https://github.com/richielmartillo/ci-cd-teste-exemplo-ui-1-jenkins) | Projeto de automação de interface integrado ao Jenkins. | JavaScript, Cypress, Jenkins | Excluído: CI e testes automatizados. |
| [ciCdTesteExemplo](https://github.com/richielmartillo/ciCdTesteExemplo) | Exercício de integração contínua com Cypress/Jenkins. | JavaScript, Cypress, Jenkins | Excluído: CI e testes automatizados. |
| [cobol-para-mainframe](https://github.com/richielmartillo/cobol-para-mainframe) | Exercícios COBOL; um programa divide valores e formata a saída. | COBOL, PowerShell | **Incluído:** ferramenta equivalente em modo demonstração; ela não executa COBOL. |
| [consultas_chinook.sql](https://github.com/richielmartillo/consultas_chinook.sql) | Estudos e consultas SQL sobre o banco Chinook no SQLite/DBeaver. | SQL, SQLite | **Incluído:** catálogo interativo das consultas de origem; a página não executa SQL. |
| [copilot-testes-automatizados](https://github.com/richielmartillo/copilot-testes-automatizados) | Automação de testes Cypress de uma página de treino. | HTML, CSS, JavaScript, Cypress | Excluído: foco principal em automação de testes. |
| [cucumberCypressAvancado01](https://github.com/richielmartillo/cucumberCypressAvancado01) | Cenários E2E com Cypress e Cucumber. | JavaScript, Gherkin, Cypress | Excluído: testes automatizados. |
| [cucumberCypressTreino](https://github.com/richielmartillo/cucumberCypressTreino) | Modelo de automação Cypress/Cucumber para estudo. | JavaScript, Gherkin, Cypress | Excluído: testes automatizados. |
| [cypressAvancado](https://github.com/richielmartillo/cypressAvancado) | Suíte E2E de catálogo de livros. | JavaScript, Cypress | Excluído: contém testes, não a aplicação exercitada. |
| [CypressCucumber007](https://github.com/richielmartillo/CypressCucumber007) | Exercícios de automação com Cypress/Cucumber. | JavaScript, Gherkin, Cypress | Excluído: testes automatizados. |
| [desafio-missiones-app](https://github.com/richielmartillo/desafio-missiones-app) | Repositório sem arquivos na consulta. | Não reportadas | Excluído: repositório vazio; não há código para analisar ou demonstrar. |
| [dockerAvancado](https://github.com/richielmartillo/dockerAvancado) | Golden Movie Studio com frontend/backend e pasta separada de testes/containers. | JavaScript, HTML, CSS, Node.js, Docker, Cypress | **Incluído:** somente a busca de filmes do frontend, em modo local com dados de demonstração; sem API externa, backend ou credenciais. |
| [EBAC-aulaGit-GitHub](https://github.com/richielmartillo/EBAC-aulaGit-GitHub) | Página e arquivos de apoio de aula de Git/GitHub. | HTML, CSS | Excluído: material de aula sem aplicação independente. |
| [EBAC-cucumber-tests-js](https://github.com/richielmartillo/EBAC-cucumber-tests-js) | Testes BDD de uma calculadora. | JavaScript, Gherkin, Cucumber | Excluído: testes automatizados. |
| [EBAC-exercicio2](https://github.com/richielmartillo/EBAC-exercicio2) | Atividade entregue em documento Word. | DOCX | Excluído: não contém aplicação ou código executável. |
| [EBAC-Exercicios_](https://github.com/richielmartillo/EBAC-Exercicios_) | Exercícios de curso em documento Word. | DOCX | Excluído: não contém aplicação ou código executável. |
| [EBAC-honor-x8b-avaliacao](https://github.com/richielmartillo/EBAC-honor-x8b-avaliacao) | Avaliação de aparelho em documento Word. | DOCX | Excluído: conteúdo documental, não projeto de software. |
| [EBAC-Site-do-marlon](https://github.com/richielmartillo/EBAC-Site-do-marlon) | README ausente; código HTML/CSS contém galeria de desenhos, formulário e seção “Sobre”. | HTML, CSS | **Incluído:** galeria/formulário local; o envio demonstra validação no navegador e não transmite dados. |
| [ebaCypresSamples](https://github.com/richielmartillo/ebaCypresSamples) | Projeto-base de Cypress. | JavaScript, Cypress | Excluído: automação de testes. |
| [exercicio-js](https://github.com/richielmartillo/exercicio-js) | Validação de usuários e API Express com CRUD em memória; testes Jest. | JavaScript, HTML, CSS, Node.js, Express, Jest, Swagger | **Incluído:** formulário interativo com as regras de validação; a API original requer Node.js. |
| [formulario-matrix](https://github.com/richielmartillo/formulario-matrix) | Formulário Express que salva, lista e exclui nomes em arquivo. | JavaScript, Node.js, Express | **Incluído:** livro de nomes no navegador; armazenamento local é apenas demonstrativo. |
| [formulario-mensagens](https://github.com/richielmartillo/formulario-mensagens) | Formulário PHP/MySQL para enviar, listar e excluir mensagens. | PHP, SQL, MySQL | **Incluído:** livro local de mensagens em modo demonstração; sem PHP/MySQL. O código de origem contém credenciais fixas que não foram copiadas; recomenda-se revê-las/rotacioná-las. |
| [horoscopo](https://github.com/richielmartillo/horoscopo) | Aplicação Flask que escolhe mensagens para Áries, Touro e Gêmeos. | Python, HTML, Flask | **Incluído:** seletor estático de signo; não executa Flask nem consulta previsões externas. |
| [hub-de-leitura-api](https://github.com/richielmartillo/hub-de-leitura-api) | API de biblioteca com autenticação, catálogo, reservas e SQLite, descrita como material de QA. | JavaScript, Node.js, Express, SQLite, JWT, Swagger | **Incluído como origem do backend** junto ao repositório integrado abaixo; a demonstração não simula autenticação/API real. |
| [hub-de-leitura-api-cypress](https://github.com/richielmartillo/hub-de-leitura-api-cypress) | Testes Cypress da API Hub de Leitura. | JavaScript, Cypress | Excluído: testes automatizados. |
| [hub-de-leitura-api-postman](https://github.com/richielmartillo/hub-de-leitura-api-postman) | Coleção Postman e ambiente para testar a API. | JSON, Postman | Excluído: artefatos de teste de API. |
| [hub-de-leitura-docker-cypress](https://github.com/richielmartillo/hub-de-leitura-docker-cypress) | Execução de testes UI Cypress em Docker/Jenkins. | JavaScript, Docker, Cypress, Jenkins | Excluído: automação e infraestrutura de testes. |
| [hub-de-leitura-integrado3](https://github.com/richielmartillo/hub-de-leitura-integrado3) | Aplicação integrada de biblioteca com frontend, API Express e SQLite; README orientado à prática de QA. | JavaScript, HTML, CSS, Node.js, Express, SQLite, Bootstrap | **Incluído:** catálogo e reservas locais em modo demonstração; sem backend, login ou persistência remota. |
| [hub-de-leitura-teste](https://github.com/richielmartillo/hub-de-leitura-teste) | Estrutura Cypress de teste da aplicação de biblioteca. | JavaScript, Cypress | Excluído: testes automatizados; README ausente. |
| [hub-de-leitura-teste-Jenkins](https://github.com/richielmartillo/hub-de-leitura-teste-Jenkins) | Testes Cypress com configuração Jenkins/Allure. | JavaScript, Cypress, Jenkins, Allure | Excluído: testes/CI. |
| [hub-de-leitura-teste-ui](https://github.com/richielmartillo/hub-de-leitura-teste-ui) | Suíte Cypress de interface para biblioteca. | JavaScript, Cypress | Excluído: testes automatizados. |
| [hub-de-leitura-teste-ui-jenk](https://github.com/richielmartillo/hub-de-leitura-teste-ui-jenk) | Suíte Cypress de interface para biblioteca. | JavaScript, Cypress, Jenkins | Excluído: testes/CI. |
| [hub-de-leitura-teste-ui2-jenkins](https://github.com/richielmartillo/hub-de-leitura-teste-ui2-jenkins) | Automação de interface Cypress com Jenkins. | JavaScript, Cypress, Jenkins | Excluído: testes/CI. |
| [hub-de-leitura-testes-api-postman](https://github.com/richielmartillo/hub-de-leitura-testes-api-postman) | Coleção Postman para validar fluxos da API. | JSON, Postman | Excluído: testes de API. |
| [hub-de-leitura-testes-ui-cypress](https://github.com/richielmartillo/hub-de-leitura-testes-ui-cypress) | Testes de UI Cypress para a aplicação de biblioteca. | JavaScript, Cypress | Excluído: testes automatizados. |
| [hub-de-leitura-ui-cypress-allure](https://github.com/richielmartillo/hub-de-leitura-ui-cypress-allure) | Testes E2E Cypress com Allure/Jenkins. | JavaScript, Cypress, Allure, Jenkins | Excluído: testes/CI. |
| [javaScript-em-7-dias](https://github.com/richielmartillo/javaScript-em-7-dias) | README ausente; arquivos incluem exercícios de variáveis, operadores aritméticos, comparação e lógica. | JavaScript, HTML, CSS | **Incluído:** playground de operadores baseado nos exercícios. |
| [javascript-para-qa](https://github.com/richielmartillo/javascript-para-qa) | Exercícios JavaScript explicitamente voltados a QA e automação. | JavaScript, HTML, CSS | Excluído: foco principal em QA, apesar de conter exercícios de linguagem. |
| [jmeter-ebac](https://github.com/richielmartillo/jmeter-ebac) | Plano de teste de performance JMeter para BlazeDemo. | JMeter | Excluído: performance. |
| [lista-de-tarefas](https://github.com/richielmartillo/lista-de-tarefas) | Lista de tarefas com persistência no navegador. | JavaScript, HTML, CSS | **Incluído:** tarefas com adicionar, concluir, excluir e persistir localmente. |
| [modulo-22-k6-performance-tests](https://github.com/richielmartillo/modulo-22-k6-performance-tests) | Exercícios de performance com k6. | JavaScript, k6 | Excluído: performance. |
| [mongodb-json](https://github.com/richielmartillo/mongodb-json) | Dados JSON de estudantes/professores, consultas MongoDB/SQL e interface; também contém Cypress. | JavaScript, HTML, CSS, JSON, MongoDB, SQLite, Cypress | **Incluído:** explorador local de filtros nos dados de demonstração; não conecta a MongoDB/SQLite. |
| [portfolio](https://github.com/richielmartillo/portfolio) | Protótipo Flask de portfólio com links a outros projetos. | Python, Flask | Excluído: páginas contêm trechos-placeholder e links externos à lista auditada; sem demonstração de projeto própria verificável. |
| [postman-hub-de-leitura](https://github.com/richielmartillo/postman-hub-de-leitura) | Coleção/ambiente Postman para a API Hub de Leitura. | JSON, Postman | Excluído: testes de API. |
| [Postman-testes-practicar](https://github.com/richielmartillo/Postman-testes-practicar) | Coleção, ambiente e execução de testes Postman. | JSON, Postman | Excluído: testes de API. |
| [practica-de-algoritmos](https://github.com/richielmartillo/practica-de-algoritmos) | Exercícios de sequência, soma, paridade e palíndromo. | JavaScript | **Incluído:** ferramentas interativas de sequência, soma e palíndromo, corrigindo erros do exercício. |
| [product-client-hub-api](https://github.com/richielmartillo/product-client-hub-api) | API ASP.NET Core/.NET 10 em desenvolvimento, com regra de validação de cliente. | C#, .NET 10, ASP.NET Core, FluentValidation, OpenAPI | **Incluído:** formulário que demonstra somente as regras verificadas; sem executar a API nem gravar clientes. |
| [programingLife](https://github.com/richielmartillo/programingLife) | Dois exercícios JavaScript com decisões condicionais (onda e luta simuladas). | JavaScript | **Incluído:** simulador de regras ajustáveis com resultados calculados pelo JavaScript da demonstração. |
| [projeto](https://github.com/richielmartillo/projeto) | Página HTML de exercício introdutório. | HTML | Excluído: não apresenta funcionalidade independente. |
| [projeto-complementar](https://github.com/richielmartillo/projeto-complementar) | Repositório de destino, inicialmente contendo apenas a LICENSE; README ausente. | — | Não é origem; destino preservado. |
| [projeto-git](https://github.com/richielmartillo/projeto-git) | Repositório sem arquivos na consulta. | Não reportadas | Excluído: vazio, sem código para analisar. |
| [projeto-usando-ia](https://github.com/richielmartillo/projeto-usando-ia) | Exercício de plano de testes e IA para Hub de Leitura. | Markdown, PDF | Excluído: documentação de QA, não aplicação. |
| [python-com-machine-learning](https://github.com/richielmartillo/python-com-machine-learning) | Exercícios Python de classes, herança e polimorfismo; não foi encontrado código de ML. | Python | **Incluído:** demonstração didática de cadastro/atualização de pessoa; não executa Python. |
| [qa-cypress-jenkins-ci](https://github.com/richielmartillo/qa-cypress-jenkins-ci) | Repositório sem arquivos na consulta. | Não reportadas | Excluído: vazio; nome/descrição indicam QA, sem código para avaliar. |
| [qa-digital-cv](https://github.com/richielmartillo/qa-digital-cv) | Currículo digital/portfólio profissional de QA. | HTML, CSS, JavaScript, Python | Excluído: currículo pessoal, não ferramenta complementar; contém documentos pessoais que não foram copiados. |
| [qa-portfolio](https://github.com/richielmartillo/qa-portfolio) | Portfólio profissional de Engenharia de Qualidade. | HTML, CSS, JavaScript | Excluído: portfólio de QA, não aplicação independente. |
| [qa-prtfolio-es](https://github.com/richielmartillo/qa-prtfolio-es) | Portfólio de QA em espanhol. | Markdown | Excluído: conteúdo de portfólio, não aplicação. |
| [react-events](https://github.com/richielmartillo/react-events) | Exercício React/Vite com botões de clique e formulário. | JavaScript, JSX, HTML, CSS, React, Vite | **Incluído:** contadores e envio de formulário em versão estática; não requer React. |
| [react-primeiro-projeto](https://github.com/richielmartillo/react-primeiro-projeto) | README de template React/Vite, sem fontes da aplicação na árvore consultada. | README; framework citado no README: React/Vite | Excluído: sem código funcional disponível para adaptar. |
| [react-slot-machine](https://github.com/richielmartillo/react-slot-machine) | O componente ativo apresenta uma lista de seis acomodações; a slot machine está comentada. | JavaScript, JSX, HTML, CSS, React, Vite | **Incluído:** comparador de acomodações; não foi rotulado incorretamente como caça-níquel. |
| [react-state-basics](https://github.com/richielmartillo/react-state-basics) | Grade React de blocos com cores aleatórias. | JavaScript, JSX, HTML, CSS, React, Vite | **Incluído:** grade interativa de cores com ações de reinício. |
| [richielmartillo](https://github.com/richielmartillo/richielmartillo) | README de perfil GitHub. | Markdown | Excluído: configuração de perfil, não projeto. |
| [teste-wdio](https://github.com/richielmartillo/teste-wdio) | Testes WebdriverIO, incluindo configuração mobile/Page Object. | JavaScript, HTML, CSS, WebdriverIO | Excluído: automação de testes. |
| [testes-funcionais-busca-de-filmes](https://github.com/richielmartillo/testes-funcionais-busca-de-filmes) | Aplicação estática de busca de filmes e Cypress; o README identifica QA como objetivo do repositório. | JavaScript, HTML, CSS, Cypress | **Incluído somente como aplicação:** busca local paginada com catálogo estático; testes Cypress não foram copiados. |
| [testes-mobile-qa](https://github.com/richielmartillo/testes-mobile-qa) | Repositório sem arquivos na consulta. | Não reportadas | Excluído: vazio; não há código para analisar. |
| [testes-unitarios-jest](https://github.com/richielmartillo/testes-unitarios-jest) | Exercícios de funções e testes Jest, com interface de usuários de exemplo. | JavaScript, HTML, CSS, Jest | Excluído: objetivo principal é ensinar testes unitários; a interface não é um produto independente. |
| [treinamento-git](https://github.com/richielmartillo/treinamento-git) | Página HTML/CSS de treinamento de Git. | HTML, CSS | Excluído: material didático estático. |
| [treinamento-java](https://github.com/richielmartillo/treinamento-java) | README de curso; não havia arquivos `.java` na árvore consultada. | README; linguagem não reportada | Excluído: nenhum programa Java acessível para analisar ou demonstrar. |

## Demonstrações incluídas

Cada demonstração aponta de volta para o código original. As versões estáticas usam HTML/CSS/JavaScript e são explicitamente identificadas como modo de demonstração quando a origem depende de servidor, banco, API ou outra linguagem:

- Cadastro de produtos: `cadastroBatman`.
- IMC: `calculadora-imc`.
- Cálculo equivalente, não execução COBOL: `cobol-para-mainframe`.
- Consulta SQL de referência (sem execução): `consultas_chinook.sql`.
- Galeria e formulário local: `EBAC-Site-do-marlon`.
- Validação de usuários/API: `exercicio-js`.
- Livro local de nomes: `formulario-matrix`.
- Livro local de mensagens: `formulario-mensagens`.
- Seletor de horóscopo: `horoscopo`.
- Catálogo de biblioteca: `hub-de-leitura-integrado3`, com link complementar para `hub-de-leitura-api`.
- Operadores JavaScript: `javaScript-em-7-dias`.
- Lista de tarefas: `lista-de-tarefas`.
- Consultas de estudantes em dados locais: `mongodb-json`.
- Exercícios de algoritmos: `practica-de-algoritmos`.
- Validação de cliente: `product-client-hub-api`.
- Regras condicionais: `programingLife`.
- Exercícios de POO (versão demonstrativa JS): `python-com-machine-learning`.
- Eventos e formulário: `react-events`.
- Catálogo de acomodações: `react-slot-machine`.
- Grade de cores: `react-state-basics`.
- Busca paginada de filmes: aplicação de `testes-funcionais-busca-de-filmes`.
- Catálogo de filmes: frontend de `dockerAvancado`.

## Acesso, execução e licenças

- Os 75 repositórios públicos foram listados com paginação e os metadados/READMEs/árvores estavam acessíveis, exceto os três repositórios explicitamente marcados como vazios e os READMEs ausentes mencionados na tabela. Não foi possível analisar código em repositórios vazios.
- As origens não foram modificadas. Os demos são implementações de navegador; não executam Flask, PHP, Node/Express, SQLite, MongoDB, .NET, Python ou COBOL.
- O destino tinha apenas a `LICENSE` MIT. Ela foi preservada sem alteração. Não foi encontrada licença separada em vários repositórios de origem; nesses casos o portal mantém crédito/link e não redistribui suas árvores de código. As duas imagens da galeria necessárias à demonstração foram reaproveitadas com crédito, removendo os segmentos EXIF antes de incluí-las.
- O README do Hub de Leitura registra termos de uso educacional e crédito; o portal mantém o contexto educacional e aponta para os dois repositórios originais.
- Código de origem contém credenciais/configuração sensível em `formulario-mensagens` e no frontend de filmes de `dockerAvancado`. Esses valores não foram copiados. O demo de filmes usa dados locais; o demo PHP não conecta a banco. Recomenda-se revogar/rotacionar credenciais eventualmente válidas nos repositórios de origem.
- A demonstração de filmes não usa a API OMDb nem reproduz a credencial da origem. A busca é limitada ao catálogo local embutido.
- O repo `portfolio` referencia projetos que não aparecem entre os 75 repositórios auditados; esses links não foram tratados como projetos de origem verificados.
- O checkout da origem foi feito somente para leitura; nenhum `node_modules`, banco, executável, documento pessoal, arquivo de cobertura ou segredo foi copiado ao destino.

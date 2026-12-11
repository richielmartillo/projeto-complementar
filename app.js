const projects = [
  {
    name: "Cadastro de produtos",
    category: "Aplicações",
    description: "Cadastre itens, ajuste estoque e acompanhe uma lista de produtos em um painel leve.",
    function: "Criar, editar e remover produtos; validar preço e quantidade.",
    tech: ["Node.js", "SQLite", "JavaScript"],
    search: "inventário estoque CRUD banco local",
    demo: "./demos/cadastro-produtos/index.html",
    source: "https://github.com/richielmartillo/cadastroBatman"
  },
  {
    name: "Calculadora de IMC",
    category: "Ferramentas",
    description: "Calcule o índice de massa corporal com entradas em unidades métricas e classificação legível.",
    function: "Validar peso e altura e calcular o IMC.",
    tech: ["JavaScript", "HTML", "CSS"],
    search: "saúde peso altura calculadora",
    demo: "./demos/imc/index.html",
    source: "https://github.com/richielmartillo/calculadora-imc"
  },
  {
    name: "Divisão decimal · COBOL",
    category: "Lógica",
    description: "Explore a conta e a formatação decimal usadas no exercício de divisão em COBOL.",
    function: "Alterar dividendo/divisor e visualizar o resultado equivalente.",
    tech: ["COBOL", "JavaScript"],
    search: "mainframe dividir cálculo decimal",
    demo: "./demos/cobol/index.html",
    source: "https://github.com/richielmartillo/cobol-para-mainframe"
  },
  {
    name: "Consultas Chinook",
    category: "Dados",
    description: "Navegue por consultas reais do exercício SQL, com JOIN, filtros, agrupamentos e ordenação.",
    function: "Filtrar consultas por operação e copiar SQL para usar no SQLite/DBeaver.",
    tech: ["SQL", "SQLite"],
    search: "banco de dados artista álbum música consulta join",
    demo: "./demos/chinook-sql/index.html",
    source: "https://github.com/richielmartillo/consultas_chinook.sql"
  },
  {
    name: "Galeria e contato",
    category: "Web",
    description: "Uma galeria responsiva de desenhos com formulário de contato validado no navegador.",
    function: "Explorar imagens e validar uma mensagem demonstrativa.",
    tech: ["HTML", "CSS", "JavaScript"],
    search: "site responsivo imagens formulário frontend",
    demo: "./demos/galeria/index.html",
    source: "https://github.com/richielmartillo/EBAC-Site-do-marlon"
  },
  {
    name: "Validador de usuários",
    category: "Aplicações",
    description: "Verifique idade mínima, e-mail e status ativo antes de aprovar um cadastro.",
    function: "Validar usuários de exemplo e testar uma nova entrada.",
    tech: ["JavaScript", "Node.js", "Express"],
    search: "API cadastro cliente email idade regra",
    demo: "./demos/usuarios/index.html",
    source: "https://github.com/richielmartillo/exercicio-js"
  },
  {
    name: "Livro de nomes",
    category: "Web",
    description: "Registre nomes e organize uma lista com ações para remover cada entrada.",
    function: "Adicionar, listar e excluir nomes.",
    tech: ["Node.js", "Express", "JavaScript"],
    search: "formulário nomes lista salvar",
    demo: "./demos/nomes/index.html",
    source: "https://github.com/richielmartillo/formulario-matrix"
  },
  {
    name: "Livro de mensagens",
    category: "Web",
    description: "Envie e gerencie mensagens em uma pequena página de recados.",
    function: "Validar, adicionar e excluir mensagens.",
    tech: ["PHP", "MySQL", "JavaScript"],
    search: "formulário recados texto banco de dados",
    demo: "./demos/mensagens/index.html",
    source: "https://github.com/richielmartillo/formulario-mensagens"
  },
  {
    name: "Horóscopo do dia",
    category: "Ferramentas",
    description: "Escolha entre os três signos definidos no projeto Flask e receba uma mensagem.",
    function: "Selecionar Áries, Touro ou Gêmeos e gerar uma mensagem local.",
    tech: ["Python", "Flask", "HTML"],
    search: "signo previsão astrologia mensagem",
    demo: "./demos/horoscopo/index.html",
    source: "https://github.com/richielmartillo/horoscopo"
  },
  {
    name: "Hub de Leitura",
    category: "Aplicações",
    description: "Explore um catálogo de livros, filtre por categoria e simule uma reserva local.",
    function: "Buscar, filtrar disponibilidade e reservar no modo demonstração.",
    tech: ["Node.js", "Express", "SQLite", "JavaScript"],
    search: "biblioteca catálogo empréstimo reserva livro",
    demo: "./demos/biblioteca/index.html",
    source: "https://github.com/richielmartillo/hub-de-leitura-integrado3"
  },
  {
    name: "Playground de operadores",
    category: "Lógica",
    description: "Experimente operações aritméticas, comparações e expressões lógicas do curso de JavaScript.",
    function: "Alterar valores e observar resultados calculados pelo JavaScript da página.",
    tech: ["JavaScript", "HTML"],
    search: "aprendizado operadores igualdade variável lógica",
    demo: "./demos/operadores/index.html",
    source: "https://github.com/richielmartillo/javaScript-em-7-dias"
  },
  {
    name: "Lista de tarefas",
    category: "Ferramentas",
    description: "Organize tarefas do dia e mantenha o estado salvo neste navegador.",
    function: "Adicionar, concluir, remover e limpar tarefas finalizadas.",
    tech: ["JavaScript", "HTML", "CSS"],
    search: "to do checklist produtividade localStorage",
    demo: "./demos/tarefas/index.html",
    source: "https://github.com/richielmartillo/lista-de-tarefas"
  },
  {
    name: "Explorador de dados",
    category: "Dados",
    description: "Filtre registros de estudantes por curso e nota usando campos do conjunto JSON original.",
    function: "Pesquisar, filtrar curso/nota e ordenar registros de demonstração.",
    tech: ["JavaScript", "JSON", "MongoDB"],
    search: "estudantes professores notas banco consultas filtro",
    demo: "./demos/dados/index.html",
    source: "https://github.com/richielmartillo/mongodb-json"
  },
  {
    name: "Prática de algoritmos",
    category: "Lógica",
    description: "Resolva sequências, somas e palíndromos com entradas próprias.",
    function: "Calcular sequência, verificar item em lista e identificar palíndromo.",
    tech: ["JavaScript"],
    search: "exercícios matemática texto sequência soma",
    demo: "./demos/algoritmos/index.html",
    source: "https://github.com/richielmartillo/practica-de-algoritmos"
  },
  {
    name: "Cadastro de clientes · API C#",
    category: "Aplicações",
    description: "Teste no navegador as regras de nome e e-mail verificadas no projeto ASP.NET.",
    function: "Validar os campos de um cliente antes de uma futura chamada à API.",
    tech: ["C#", ".NET", "ASP.NET Core"],
    search: "cliente cadastro email servidor API backend",
    demo: "./demos/clientes/index.html",
    source: "https://github.com/richielmartillo/product-client-hub-api"
  },
  {
    name: "Cenários condicionais",
    category: "Lógica",
    description: "Ajuste os atributos dos cenários de surfe e compare os ramos condicionais.",
    function: "Calcular o resultado a partir das condições do exercício.",
    tech: ["JavaScript"],
    search: "lógica if else condições onda energia",
    demo: "./demos/cenarios/index.html",
    source: "https://github.com/richielmartillo/programingLife"
  },
  {
    name: "Objetos e colaboradores · Python",
    category: "Lógica",
    description: "Explore atributos, atualização de idade e promoção do exercício de classes Pessoa.",
    function: "Editar dados demonstrativos e verificar regras de atualização.",
    tech: ["Python"],
    search: "POO classes objetos herança cargo idade",
    demo: "./demos/poo/index.html",
    source: "https://github.com/richielmartillo/python-com-machine-learning"
  },
  {
    name: "Eventos e formulário · React",
    category: "Web",
    description: "Experimente contadores de cliques e o envio de formulário do exercício React.",
    function: "Acionar eventos e apresentar o estado atualizado.",
    tech: ["React", "JavaScript", "CSS"],
    search: "frontend clique botão formulário estado",
    demo: "./demos/eventos/index.html",
    source: "https://github.com/richielmartillo/react-events"
  },
  {
    name: "Comparador de acomodações · React",
    category: "Aplicações",
    description: "Compare as seis acomodações que são renderizadas pelo componente ativo do projeto.",
    function: "Pesquisar, filtrar por valor e ordenar por avaliação.",
    tech: ["React", "JavaScript", "CSS"],
    search: "hospedagem propriedade preço avaliação catálogo",
    demo: "./demos/acomodacoes/index.html",
    source: "https://github.com/richielmartillo/react-slot-machine"
  },
  {
    name: "Grade interativa de cores · React",
    category: "Web",
    description: "Mude cores individuais ou toda a grade, seguindo a ideia do estado por componente.",
    function: "Gerar cores e reiniciar as células.",
    tech: ["React", "JavaScript", "CSS"],
    search: "state estado paleta cor grid interface",
    demo: "./demos/cores/index.html",
    source: "https://github.com/richielmartillo/react-state-basics"
  },
  {
    name: "Busca de filmes",
    category: "Web",
    description: "Pesquise títulos em um catálogo local, veja resumos e navegue entre páginas.",
    function: "Busca instantânea, estado vazio, limpar e paginação.",
    tech: ["JavaScript", "HTML", "CSS"],
    search: "cinema catálogo título filme páginas buscar",
    demo: "./demos/filmes/index.html",
    source: "https://github.com/richielmartillo/testes-funcionais-busca-de-filmes"
  },
  {
    name: "Catálogo de filmes · Golden Movie Studio",
    category: "Web",
    description: "Explore recomendações e pesquise filmes sem chamar a API externa usada na origem.",
    function: "Filtrar um conjunto local e limpar resultados.",
    tech: ["JavaScript", "Node.js", "Docker"],
    search: "filmes busca recomendação aplicativo servidor",
    demo: "./demos/golden-movies/index.html",
    source: "https://github.com/richielmartillo/dockerAvancado/tree/main/golden-movie-studio-frontend"
  }
];

const grid = document.querySelector("#project-grid");
const search = document.querySelector("#project-search");
const searchForm = document.querySelector("#search-form");
const categories = document.querySelector("#category-filters");
const technology = document.querySelector("#technology-filter");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");

const categoryOptions = ["Todos", ...new Set(projects.map((project) => project.category))];
const technologyOptions = [...new Set(projects.flatMap((project) => project.tech))].sort((a, b) => a.localeCompare(b, "pt-BR"));
let selectedCategory = "Todos";

function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
}

function renderFilters() {
  for (const category of categoryOptions) {
    const button = document.createElement("button");
    button.className = "filter-chip";
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === selectedCategory));
    button.addEventListener("click", () => {
      selectedCategory = category;
      renderFilters();
      renderProjects();
    });
    categories.append(button);
  }

  for (const option of technologyOptions) {
    const item = document.createElement("option");
    item.value = option;
    item.textContent = option;
    technology.append(item);
  }
}

function matchesSearch(project, term) {
  const content = [project.name, project.description, project.function, project.category, ...project.tech, project.search].join(" ");
  return normalize(content).includes(normalize(term));
}

function createCard(project, index) {
  const article = document.createElement("article");
  article.className = "project-card";

  const top = document.createElement("div");
  top.className = "card-top";
  const category = document.createElement("span");
  category.className = "category-label";
  category.textContent = project.category;
  const number = document.createElement("span");
  number.className = "card-index";
  number.textContent = String(index + 1).padStart(2, "0");
  top.append(category, number);

  const title = document.createElement("h3");
  title.textContent = project.name;
  const description = document.createElement("p");
  description.textContent = project.description;
  const tags = document.createElement("div");
  tags.className = "card-tags";
  for (const item of project.tech) {
    const tag = document.createElement("span");
    tag.className = "tech-tag";
    tag.textContent = item;
    tags.append(tag);
  }

  const actions = document.createElement("div");
  actions.className = "card-actions";
  const demo = document.createElement("a");
  demo.href = project.demo;
  demo.textContent = "Abrir demonstração";
  const code = document.createElement("a");
  code.href = project.source;
  code.target = "_blank";
  code.rel = "noopener noreferrer";
  code.textContent = "Ver código ↗";
  actions.append(demo, code);
  article.append(top, title, description, tags, actions);
  return article;
}

function renderProjects() {
  const term = search.value.trim();
  const tech = technology.value;
  const visible = projects.filter((project) => {
    const categoryMatches = selectedCategory === "Todos" || project.category === selectedCategory;
    const techMatches = !tech || project.tech.includes(tech);
    return categoryMatches && techMatches && matchesSearch(project, term);
  });

  grid.replaceChildren(...visible.map(createCard));
  resultCount.textContent = `${visible.length} de ${projects.length} projetos`;
  emptyState.hidden = visible.length > 0;
}

search.addEventListener("input", renderProjects);
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderProjects();
});
technology.addEventListener("change", renderProjects);
renderFilters();
renderProjects();

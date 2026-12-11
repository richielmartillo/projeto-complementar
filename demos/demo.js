const root = document.querySelector("[data-demo]");
const demoId = root?.dataset.demo;
const heading = document.querySelector("#demo-heading");
const content = document.querySelector("#demo-content");

const demos = {
  "cadastro-produtos": {
    title: "Cadastro de produtos",
    description: "O projeto de origem expõe operações CRUD sobre uma tabela de produtos. Este painel reproduz o fluxo no navegador para experimentar validações e estados.",
    mode: "Modo demonstração · dados salvos somente neste navegador",
    limitation: "A origem usa Express e SQLite. Esta página não executa a API e não altera o banco original."
  },
  imc: {
    title: "Calculadora de IMC",
    description: "Informe peso e altura para calcular o índice de massa corporal. A classificação é uma referência geral, não um diagnóstico.",
    mode: "Ferramenta interativa",
    limitation: "O cálculo usa os valores informados no navegador; não envia nem armazena dados."
  },
  cobol: {
    title: "Divisão decimal · COBOL",
    description: "Altere os valores para explorar a divisão e a apresentação com duas casas decimais do exercício COBOL.",
    mode: "Modo demonstração · cálculo equivalente em JavaScript",
    limitation: "Esta página não compila nem executa COBOL. A versão original e as instruções de execução permanecem no repositório de origem."
  },
  "chinook-sql": {
    title: "Consultas Chinook",
    description: "Consulte e copie exemplos do arquivo de entrega SQL: artistas, músicas, gêneros, álbuns e clientes.",
    mode: "Referência interativa · sem execução de SQL",
    limitation: "O repositório contém scripts, mas não contém o banco Chinook. Os comandos abaixo são exibidos para execução local no SQLite/DBeaver; nenhum resultado é simulado."
  },
  galeria: {
    title: "Galeria e contato",
    description: "Uma galeria responsiva acompanhada de um formulário acessível para testar validação no navegador.",
    mode: "Modo demonstração · o formulário não envia mensagens",
    limitation: "A confirmação fica apenas nesta página. Nenhum dado pessoal é transmitido ou armazenado."
  },
  usuarios: {
    title: "Validador de usuários",
    description: "Experimente as regras do exercício: nome preenchido, idade mínima de 18 anos, formato de e-mail e usuário ativo.",
    mode: "Modo demonstração · interface local",
    limitation: "O projeto original também inclui uma API Express em memória. Esta página não faz requisições HTTP nem persiste cadastros."
  },
  nomes: {
    title: "Livro de nomes",
    description: "Adicione e remova nomes, como no formulário original que mantinha uma lista no servidor.",
    mode: "Modo demonstração · armazenamento local do navegador",
    limitation: "A origem grava em arquivo pelo Express. Aqui, os dados ficam neste navegador e não são sincronizados."
  },
  mensagens: {
    title: "Livro de mensagens",
    description: "Publique uma mensagem de exemplo e organize as entradas desta sessão do navegador.",
    mode: "Modo demonstração · armazenamento local do navegador",
    limitation: "A origem usa PHP e MySQL. Esta página não conecta ao banco nem envia mensagens; nenhum dado/credencial da origem foi incluído."
  },
  horoscopo: {
    title: "Horóscopo do dia",
    description: "Escolha um dos signos presentes no exercício Flask e gere uma mensagem para a demonstração.",
    mode: "Modo demonstração · conteúdo local",
    limitation: "O código original escolhe mensagens aleatórias para Áries, Touro e Gêmeos. A página não executa Flask nem fornece previsões em tempo real."
  },
  biblioteca: {
    title: "Hub de Leitura",
    description: "Pesquise o catálogo, filtre por categoria/disponibilidade e experimente uma reserva local.",
    mode: "Modo demonstração · catálogo e reservas locais",
    limitation: "A origem é uma aplicação Node/Express com SQLite, autenticação e API. Esta página não chama o backend, não autentica e não persiste reservas no servidor."
  },
  operadores: {
    title: "Playground de operadores",
    description: "Experimente operadores aritméticos, comparações e expressões lógicas do material de JavaScript.",
    mode: "Executado no navegador com JavaScript",
    limitation: "Os resultados são calculados pela implementação JavaScript desta página; nenhum serviço externo é usado."
  },
  tarefas: {
    title: "Lista de tarefas",
    description: "Crie tarefas, marque as concluídas e limpe o que já terminou.",
    mode: "Ferramenta interativa · armazenamento local",
    limitation: "As tarefas ficam somente neste navegador."
  },
  dados: {
    title: "Explorador de dados",
    description: "Explore filtros por curso e nota inspirados nas consultas MongoDB do repositório.",
    mode: "Modo demonstração · registros sintéticos em JavaScript",
    limitation: "Os registros são exemplos sintéticos com campos compatíveis. Não executamos MongoDB/SQLite nem copiamos dados pessoais da origem."
  },
  algoritmos: {
    title: "Prática de algoritmos",
    description: "Teste sequências numéricas, soma de valores e verificação de palíndromos.",
    mode: "Executado no navegador com JavaScript",
    limitation: "A verificação de palíndromo foi ajustada para ignorar espaços, pontuação e diferenças entre maiúsculas/minúsculas."
  },
  clientes: {
    title: "Cadastro de clientes · API C#",
    description: "Verifique no formulário as regras de nome obrigatório e e-mail aplicadas pelo validador do projeto.",
    mode: "Modo demonstração · validação local em JavaScript",
    limitation: "A origem é uma API ASP.NET Core/.NET 10 em desenvolvimento. Esta página não executa C#, não chama a API nem grava clientes."
  },
  cenarios: {
    title: "Cenários condicionais",
    description: "Ajuste os atributos do cenário de surfe para observar os mesmos ramos if/else do exercício.",
    mode: "Executado no navegador com JavaScript",
    limitation: "São cenários lúdicos de lógica, sem modelar condições físicas reais."
  },
  poo: {
    title: "Objetos e colaboradores · Python",
    description: "Explore os atributos e as regras de atualização de idade e promoção do exercício da classe Pessoa.",
    mode: "Modo demonstração · interface implementada em JavaScript",
    limitation: "Esta página não executa Python. A implementação original está disponível no link de código."
  },
  eventos: {
    title: "Eventos e formulário · React",
    description: "Experimente estados de clique e submissão inspirados nos componentes do exercício.",
    mode: "Modo demonstração · HTML/JavaScript, sem runtime React",
    limitation: "A interface preserva o comportamento demonstrado, mas esta página não executa React nem monta a aplicação Vite."
  },
  acomodacoes: {
    title: "Comparador de acomodações · React",
    description: "Compare as seis acomodações definidas na lista que o projeto React efetivamente renderiza.",
    mode: "Modo demonstração · HTML/JavaScript, sem runtime React",
    limitation: "O nome do repositório menciona slot machine, mas esse componente está comentado; a aplicação ativa é uma lista de propriedades."
  },
  cores: {
    title: "Grade interativa de cores · React",
    description: "Mude células individualmente ou gere uma nova paleta para toda a grade.",
    mode: "Modo demonstração · HTML/JavaScript, sem runtime React",
    limitation: "A página reproduz a interação de estado da grade, mas não executa React/Vite."
  },
  filmes: {
    title: "Busca de filmes",
    description: "Pesquise títulos no catálogo, acompanhe os resultados e navegue entre páginas.",
    mode: "Modo demonstração · catálogo ficcional local",
    limitation: "Os títulos e sinopses são dados locais de demonstração; não há API, imagens remotas ou pesquisa de filmes reais."
  },
  "golden-movies": {
    title: "Catálogo de filmes · Golden Movie Studio",
    description: "Explore títulos recomendados e pesquise no catálogo local sem depender de serviços externos.",
    mode: "Modo demonstração · catálogo local",
    limitation: "A origem integra OMDb, backend Node e cadastro. Este modo não usa a API, não possui backend e não inclui credenciais."
  }
};

const origins = {
  "cadastro-produtos": ["https://github.com/richielmartillo/cadastroBatman"],
  imc: ["https://github.com/richielmartillo/calculadora-imc"],
  cobol: ["https://github.com/richielmartillo/cobol-para-mainframe"],
  "chinook-sql": ["https://github.com/richielmartillo/consultas_chinook.sql"],
  galeria: ["https://github.com/richielmartillo/EBAC-Site-do-marlon"],
  usuarios: ["https://github.com/richielmartillo/exercicio-js"],
  nomes: ["https://github.com/richielmartillo/formulario-matrix"],
  mensagens: ["https://github.com/richielmartillo/formulario-mensagens"],
  horoscopo: ["https://github.com/richielmartillo/horoscopo"],
  biblioteca: [
    "https://github.com/richielmartillo/hub-de-leitura-integrado3",
    "https://github.com/richielmartillo/hub-de-leitura-api"
  ],
  operadores: ["https://github.com/richielmartillo/javaScript-em-7-dias"],
  tarefas: ["https://github.com/richielmartillo/lista-de-tarefas"],
  dados: ["https://github.com/richielmartillo/mongodb-json"],
  algoritmos: ["https://github.com/richielmartillo/practica-de-algoritmos"],
  clientes: ["https://github.com/richielmartillo/product-client-hub-api"],
  cenarios: ["https://github.com/richielmartillo/programingLife"],
  poo: ["https://github.com/richielmartillo/python-com-machine-learning"],
  eventos: ["https://github.com/richielmartillo/react-events"],
  acomodacoes: ["https://github.com/richielmartillo/react-slot-machine"],
  cores: ["https://github.com/richielmartillo/react-state-basics"],
  filmes: ["https://github.com/richielmartillo/testes-funcionais-busca-de-filmes"],
  "golden-movies": ["https://github.com/richielmartillo/dockerAvancado/tree/main/golden-movie-studio-frontend"]
};

function node(tag, className = "", text = "") {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== "") item.textContent = text;
  return item;
}

function button(text, onClick, className = "demo-button") {
  const item = node("button", className, text);
  item.type = "button";
  item.addEventListener("click", onClick);
  return item;
}

function labelInput(labelText, options = {}) {
  const label = node("label", "demo-label", labelText);
  const input = document.createElement(options.multiline ? "textarea" : "input");
  input.name = options.name || labelText.toLowerCase().replaceAll(" ", "-");
  input.id = `${demoId}-${input.name}`;
  if (options.type) input.type = options.type;
  if (options.min !== undefined) input.min = String(options.min);
  if (options.max !== undefined) input.max = String(options.max);
  if (options.step !== undefined) input.step = String(options.step);
  if (options.required) input.required = true;
  if (options.placeholder) input.placeholder = options.placeholder;
  if (options.value !== undefined) input.value = String(options.value);
  if (options.maxLength) input.maxLength = options.maxLength;
  if (options.checked) input.checked = true;
  if (options.autocomplete) input.autocomplete = options.autocomplete;
  label.htmlFor = input.id;
  label.append(input);
  return { label, input };
}

function labeledSelect(labelText, options, value = "") {
  const label = node("label", "demo-label", labelText);
  const select = document.createElement("select");
  select.id = `${demoId}-${labelText.toLowerCase().replaceAll(" ", "-")}`;
  select.name = select.id;
  for (const [optionValue, optionLabel] of options) {
    const option = node("option", "", optionLabel);
    option.value = optionValue;
    select.append(option);
  }
  select.value = value;
  label.htmlFor = select.id;
  label.append(select);
  return { label, select };
}

function statusElement() {
  const status = node("p", "demo-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  return status;
}

function setStatus(status, message, isError = false) {
  status.textContent = message;
  status.classList.toggle("error", isError);
}

function panel(title) {
  const section = node("section", "demo-panel");
  section.setAttribute("aria-label", title);
  section.append(node("h2", "", title));
  return section;
}

function textCard(title, lines) {
  const card = node("article", "demo-card");
  card.append(node("h3", "", title));
  for (const line of lines) card.append(node("p", "", line));
  return card;
}

function readLocal(key, fallback, status) {
  try {
    const stored = localStorage.getItem(key);
    if (stored === null) return fallback;
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new TypeError("Formato de armazenamento inválido.");
    return parsed;
  } catch {
    setStatus(status, "Não foi possível ler o armazenamento local; os dados desta sessão não serão persistidos.", true);
    return fallback;
  }
}

function writeLocal(key, value, status) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    setStatus(status, "Não foi possível gravar no armazenamento local. Verifique as permissões do navegador.", true);
    return false;
  }
}

function addOrigin() {
  const block = node("div", "demo-origin");
  const sourceLinks = origins[demoId] || [];
  sourceLinks.forEach((url, index) => {
    const link = node("a", "", sourceLinks.length > 1 ? `Código de origem ${index === 0 ? "(app)" : "(API)"}` : "Código de origem");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    block.append(link);
  });
  const inventory = node("a", "", "Inventário e limitações");
  inventory.href = "../../docs/inventario.md";
  block.append(inventory);
  return block;
}

function renderFrame() {
  const info = demos[demoId];
  if (!info) {
    heading.textContent = "Demonstração não encontrada";
    return false;
  }
  heading.append(node("p", "eyebrow", "PROJETO DE ORIGEM · DEMONSTRAÇÃO"));
  const title = node("h1");
  title.textContent = info.title;
  heading.append(title, node("p", "", info.description));
  const mode = node("span", "demo-mode", info.mode);
  heading.append(mode);
  return true;
}

function renderImc() {
  const section = panel("Informe seus dados");
  const form = node("form", "demo-form");
  const weight = labelInput("Peso (kg)", { type: "number", name: "peso", min: 1, max: 500, step: 0.1, required: true, value: 70 });
  const height = labelInput("Altura (cm)", { type: "number", name: "altura", min: 50, max: 250, step: 0.1, required: true, value: 170 });
  const actions = node("div", "demo-actions wide");
  const result = statusElement();
  actions.append(button("Calcular IMC", () => form.requestSubmit()));
  form.append(weight.label, height.label, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const kg = Number(weight.input.value);
    const meters = Number(height.input.value) / 100;
    if (!Number.isFinite(kg) || !Number.isFinite(meters) || kg <= 0 || meters < 0.5 || meters > 2.5) {
      setStatus(result, "Informe peso positivo e altura entre 50 e 250 cm.", true);
      return;
    }
    const bmi = kg / (meters * meters);
    const classification = bmi < 18.5 ? "Abaixo do peso" : bmi < 25 ? "Faixa de referência" : bmi < 30 ? "Acima da faixa de referência" : "Obesidade";
    setStatus(result, `IMC ${bmi.toFixed(1).replace(".", ",")} · ${classification}. Esta referência não substitui avaliação profissional.`);
  });
  section.append(form, result);
  content.append(section);
}

function renderCobol() {
  const section = panel("Divisão do exercício");
  const form = node("form", "demo-form");
  const dividend = labelInput("Dividendo", { type: "number", name: "dividendo", min: 0, max: 99999, step: 1, required: true, value: 20000 });
  const divisor = labelInput("Divisor", { type: "number", name: "divisor", min: 1, max: 99, step: 1, required: true, value: 7 });
  const actions = node("div", "demo-actions wide");
  const result = statusElement();
  actions.append(button("Calcular equivalente", () => form.requestSubmit()));
  form.append(dividend.label, divisor.label, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const a = Number(dividend.input.value);
    const b = Number(divisor.input.value);
    if (!Number.isInteger(a) || a < 0 || a > 99999 || !Number.isInteger(b) || b < 1 || b > 99) {
      setStatus(result, "Use um dividendo inteiro de 0 a 99999 e um divisor inteiro de 1 a 99.", true);
      return;
    }
    const formatted = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(a / b);
    setStatus(result, `Resultado equivalente: ${formatted}`);
  });
  section.append(form, result, node("p", "demo-help", "O exercício original usa 20000 ÷ 7 e apresenta duas casas decimais."));
  content.append(section);
}

const sqlQueries = [
  ["Artistas em ordem alfabética", "SELECT *\nFROM Artist\nORDER BY Name ASC;", "ORDER BY"],
  ["Músicas com mais de cinco minutos", "SELECT *\nFROM Track\nWHERE Milliseconds > 300000;", "WHERE"],
  ["Músicas do gênero Rock", "SELECT Track.Name AS Musica,\n       Genre.Name AS Genero\nFROM Track\nINNER JOIN Genre ON Track.GenreId = Genre.GenreId\nWHERE Genre.Name = 'Rock';", "JOIN · WHERE"],
  ["Álbuns e artistas", "SELECT Album.Title AS Album,\n       Artist.Name AS Artista\nFROM Album\nINNER JOIN Artist ON Album.ArtistId = Artist.ArtistId;", "JOIN"],
  ["Faixas do álbum Let There Be Rock", "SELECT Track.Name AS Musica,\n       Album.Title AS Album\nFROM Track\nINNER JOIN Album ON Track.AlbumId = Album.AlbumId\nWHERE Album.Title = 'Let There Be Rock';", "JOIN · WHERE"],
  ["Clientes do Brasil", "SELECT *\nFROM Customer\nWHERE Country = 'Brazil';", "WHERE"],
  ["Total de músicas por gênero", "SELECT Genre.Name AS Genero,\n       COUNT(Track.TrackId) AS Total_Musicas\nFROM Genre\nINNER JOIN Track ON Genre.GenreId = Track.GenreId\nGROUP BY Genre.Name\nORDER BY Total_Musicas DESC;", "JOIN · GROUP BY · COUNT"],
  ["Músicas com Love no nome", "SELECT *\nFROM Track\nWHERE Name LIKE '%Love%';", "LIKE"]
];

function renderSql() {
  const section = panel("Biblioteca de consultas");
  const search = labelInput("Filtrar por consulta ou operação", { type: "search", name: "filtro-sql", placeholder: "Ex.: JOIN, artista, gênero" });
  const select = labeledSelect("Consulta", sqlQueries.map((query, index) => [String(index), query[0]]));
  const code = node("pre", "demo-code");
  code.setAttribute("aria-label", "Comando SQL");
  const status = statusElement();
  const actions = node("div", "demo-actions");
  const copy = button("Copiar SQL", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      setStatus(status, "SQL copiado para a área de transferência.");
    } catch {
      setStatus(status, "Não foi possível copiar. Selecione o comando manualmente.", true);
    }
  });
  actions.append(copy);
  const help = node("p", "demo-help", "");
  function showSelected() {
    const query = sqlQueries[Number(select.select.value)];
    code.textContent = query[1];
    help.textContent = `Operações: ${query[2]}. Execute este comando em uma cópia local do banco Chinook.`;
  }
  function filterQueries() {
    const term = search.input.value.trim().toLocaleLowerCase("pt-BR");
    const matches = sqlQueries.map((query, index) => ({ query, index })).filter(({ query }) => `${query[0]} ${query[2]}`.toLocaleLowerCase("pt-BR").includes(term));
    select.select.replaceChildren(...matches.map(({ query, index }) => {
      const option = node("option", "", query[0]);
      option.value = String(index);
      return option;
    }));
    select.select.disabled = matches.length === 0;
    if (matches.length) showSelected();
    else {
      code.textContent = "";
      help.textContent = "Nenhuma consulta corresponde ao filtro.";
    }
  }
  search.input.addEventListener("input", filterQueries);
  select.select.addEventListener("change", showSelected);
  showSelected();
  section.append(search.label, select.label, code, actions, status, help);
  content.append(section);
}

function renderGallery() {
  const gallery = panel("Galeria de desenhos");
  const images = node("div", "gallery-grid");
  for (const [src, alt, caption] of [
    ["../../assets/gallery/desenho.jpg", "Desenho da galeria do site de origem", "Galeria · desenho 1"],
    ["../../assets/gallery/01deseno.jpg", "Segundo desenho da galeria do site de origem", "Galeria · desenho 2"]
  ]) {
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = src;
    image.alt = alt;
    image.loading = "lazy";
    figure.append(image, node("figcaption", "", caption));
    images.append(figure);
  }
  gallery.append(images);
  const section = panel("Formulário de contato demonstrativo");
  const form = node("form", "demo-form");
  const name = labelInput("Nome completo", { name: "nome", required: true, maxLength: 100, autocomplete: "name" });
  const email = labelInput("E-mail", { name: "email", type: "email", required: true, maxLength: 160, autocomplete: "email" });
  const message = labelInput("Mensagem", { name: "mensagem", multiline: true, required: true, maxLength: 1000 });
  message.label.classList.add("wide");
  const actions = node("div", "demo-actions wide");
  const status = statusElement();
  actions.append(button("Validar mensagem", () => form.requestSubmit()));
  form.append(name.label, email.label, message.label, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    setStatus(status, `Mensagem validada para ${name.input.value.trim()}. Nenhuma mensagem foi enviada.`);
    form.reset();
  });
  section.append(form, status);
  content.append(gallery, section);
}

function renderUsers() {
  const section = panel("Validar novo cadastro");
  const form = node("form", "demo-form");
  const name = labelInput("Nome", { name: "nome", required: true, maxLength: 80, autocomplete: "name" });
  const age = labelInput("Idade", { name: "idade", type: "number", min: 0, max: 130, step: 1, required: true });
  const email = labelInput("E-mail", { name: "email", type: "email", required: true, maxLength: 160, autocomplete: "email" });
  const active = labelInput("Usuário ativo", { name: "ativo", type: "checkbox", checked: true });
  const actions = node("div", "demo-actions wide");
  const status = statusElement();
  actions.append(button("Validar cadastro", () => form.requestSubmit()));
  form.append(name.label, age.label, email.label, active.label, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const issues = [];
    if (!name.input.value.trim()) issues.push("nome");
    if (Number(age.input.value) < 18) issues.push("idade mínima de 18 anos");
    if (!email.input.validity.valid || !email.input.value.includes("@")) issues.push("e-mail");
    if (!active.input.checked) issues.push("status ativo");
    if (issues.length) setStatus(status, `Cadastro reprovado: verifique ${issues.join(", ")}.`, true);
    else setStatus(status, `Cadastro de ${name.input.value.trim()} aprovado pelas regras locais.`);
  });
  const examples = node("div", "demo-grid");
  const users = [
    ["Carlos", 25, "carlos@email.com", true],
    ["Ana", 16, "anaemail.com", false],
    ["Marcos", 30, "marcos@email.com", true],
    ["Julia", 17, "julia@email.com", true]
  ];
  for (const [userName, userAge, userEmail, isActive] of users) {
    const approved = userAge >= 18 && userEmail.includes("@") && isActive;
    examples.append(textCard(userName, [`Idade: ${userAge}`, `E-mail: ${userEmail}`, `Ativo: ${isActive ? "Sim" : "Não"}`, `Cadastro: ${approved ? "Aprovado" : "Reprovado"}`]));
  }
  section.append(form, status, node("h2", "", "Exemplos do projeto"), examples);
  content.append(section);
}

function renderNameBook() {
  const section = panel("Adicionar nome");
  const status = statusElement();
  const names = readLocal("pc-nomes-v1", [], status);
  const form = node("form", "demo-inline");
  const name = labelInput("Nome", { name: "nome", required: true, maxLength: 80, placeholder: "Ex.: Ana" });
  const submit = node("button", "demo-button", "Adicionar");
  submit.type = "submit";
  form.append(name.label, submit);
  const list = node("ul", "demo-list");
  function render() {
    list.replaceChildren();
    names.forEach((value, index) => {
      const item = node("li");
      item.append(node("span", "", value));
      item.append(button("Remover", () => {
        names.splice(index, 1);
        writeLocal("pc-nomes-v1", names, status);
        render();
        setStatus(status, `Nome removido. ${names.length} na lista.`);
      }, "demo-button secondary"));
      list.append(item);
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const value = name.input.value.trim();
    if (!value) {
      setStatus(status, "Digite um nome antes de adicionar.", true);
      return;
    }
    names.push(value);
    if (writeLocal("pc-nomes-v1", names, status)) {
      form.reset();
      render();
      setStatus(status, `Nome adicionado. ${names.length} na lista.`);
    }
  });
  render();
  section.append(form, status, list);
  content.append(section);
}

function renderMessages() {
  const section = panel("Escrever mensagem");
  const form = node("form", "demo-form");
  const name = labelInput("Seu nome", { name: "nome", required: true, maxLength: 80, autocomplete: "name" });
  const message = labelInput("Mensagem", { name: "mensagem", multiline: true, required: true, maxLength: 500 });
  message.label.classList.add("wide");
  const actions = node("div", "demo-actions wide");
  const status = statusElement();
  actions.append(button("Publicar no modo local", () => form.requestSubmit()));
  form.append(name.label, message.label, actions);
  const list = node("div", "demo-grid");
  const messages = readLocal("pc-mensagens-v1", [], status);
  function render() {
    list.replaceChildren();
    messages.forEach((entry, index) => {
      const card = textCard(entry.name, [entry.message]);
      card.append(button("Excluir", () => {
        messages.splice(index, 1);
        writeLocal("pc-mensagens-v1", messages, status);
        render();
        setStatus(status, "Mensagem removida deste navegador.");
      }, "demo-button secondary"));
      list.append(card);
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const entry = { name: name.input.value.trim(), message: message.input.value.trim() };
    if (!entry.name || !entry.message) {
      setStatus(status, "Preencha o nome e a mensagem.", true);
      return;
    }
    messages.unshift(entry);
    if (writeLocal("pc-mensagens-v1", messages, status)) {
      form.reset();
      render();
      setStatus(status, "Mensagem salva somente neste navegador.");
    }
  });
  render();
  section.append(form, status, list);
  content.append(section);
}

function renderHoroscope() {
  const messages = {
    "Áries": ["Hoje é um bom dia para iniciar projetos.", "Aja com cautela nas finanças.", "Encare desafios com otimismo."],
    "Touro": ["Foque em seu bem-estar.", "Seja flexível no trabalho.", "Um reencontro pode surpreender."],
    "Gêmeos": ["A comunicação será seu ponto forte.", "Evite discussões desnecessárias.", "Novas ideias podem surgir."]
  };
  const section = panel("Escolha um signo");
  const select = labeledSelect("Signo", Object.keys(messages).map((sign) => [sign, sign]), "Áries");
  const result = statusElement();
  result.setAttribute("aria-live", "polite");
  const actions = node("div", "demo-actions");
  actions.append(button("Gerar mensagem", () => {
    const choices = messages[select.select.value];
    const message = choices[Math.floor(Math.random() * choices.length)];
    setStatus(result, `${new Date().toLocaleDateString("pt-BR")} · ${select.select.value}: ${message}`);
  }));
  section.append(select.label, actions, result, node("p", "demo-help", "Conteúdo demonstrativo do projeto original. A mensagem é escolhida localmente e não representa previsão factual."));
  content.append(section);
}

const books = [
  { title: "Dom Casmurro", author: "Machado de Assis", category: "Ficção Clássica", copies: 5, initialCopies: 5 },
  { title: "1984", author: "George Orwell", category: "Ficção", copies: 4, initialCopies: 4 },
  { title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", category: "Infantil", copies: 10, initialCopies: 10 },
  { title: "A Revolução dos Bichos", author: "George Orwell", category: "Ficção", copies: 3, initialCopies: 3 },
  { title: "O Senhor dos Anéis: A Sociedade do Anel", author: "J. R. R. Tolkien", category: "Fantasia", copies: 2, initialCopies: 2 },
  { title: "A Arte da Guerra", author: "Sun Tzu", category: "Estratégia", copies: 6, initialCopies: 6 },
  { title: "Orgulho e Preconceito", author: "Jane Austen", category: "Romance", copies: 4, initialCopies: 4 }
];

function renderLibrary() {
  const section = panel("Catálogo local");
  const search = labelInput("Buscar título ou autor", { type: "search", name: "busca-livro", placeholder: "Ex.: Orwell" });
  const categories = labeledSelect("Categoria", [["", "Todas"], ...[...new Set(books.map((book) => book.category))].map((category) => [category, category])]);
  const availableOnly = labelInput("Somente disponíveis", { name: "disponiveis", type: "checkbox" });
  const filters = node("div", "demo-form");
  filters.append(search.label, categories.label, availableOnly.label);
  const status = statusElement();
  const list = node("div", "book-grid");
  const reservations = readLocal("pc-biblioteca-reservas-v1", [], status);
  const controls = node("div", "demo-actions");
  controls.append(button("Reiniciar reservas", () => {
    reservations.splice(0, reservations.length);
    for (const book of books) book.copies = book.initialCopies;
    if (writeLocal("pc-biblioteca-reservas-v1", reservations, status)) {
      render();
      setStatus(status, "Reservas locais reiniciadas.");
    }
  }, "demo-button secondary"));
  for (const book of books) {
    book.copies = Math.max(0, book.initialCopies - reservations.filter((title) => title === book.title).length);
  }
  function render() {
    const query = search.input.value.trim().toLocaleLowerCase("pt-BR");
    const filtered = books.filter((book) => {
      const matches = `${book.title} ${book.author}`.toLocaleLowerCase("pt-BR").includes(query);
      return matches && (!categories.select.value || book.category === categories.select.value) && (!availableOnly.input.checked || book.copies > 0);
    });
    list.replaceChildren();
    for (const book of filtered) {
      const card = textCard(book.title, [`Autor: ${book.author}`, `Categoria: ${book.category}`, `Exemplares no catálogo: ${book.copies}`]);
      const reserve = button(book.copies > 0 ? "Reservar (demo)" : "Indisponível", () => {
        if (book.copies < 1) return;
        book.copies -= 1;
        reservations.push(book.title);
        if (!writeLocal("pc-biblioteca-reservas-v1", reservations, status)) {
          reservations.pop();
          book.copies += 1;
          return;
        }
        render();
        setStatus(status, `Reserva local de “${book.title}” registrada. ${reservations.length} reserva(s) nesta demonstração.`);
      }, "demo-button secondary");
      reserve.disabled = book.copies < 1;
      card.append(reserve);
      list.append(card);
    }
    if (!filtered.length) list.append(node("p", "demo-help", "Nenhum livro corresponde aos filtros."));
  }
  search.input.addEventListener("input", render);
  categories.select.addEventListener("change", render);
  availableOnly.input.addEventListener("change", render);
  render();
  section.append(filters, controls, status, list, node("p", "demo-help", "O catálogo usa uma pequena seleção do JSON de origem. As reservas e a disponibilidade são locais e podem ser reiniciadas acima."));
  content.append(section);
}

function renderOperators() {
  const section = panel("Valores de entrada");
  const form = node("form", "demo-form");
  const a = labelInput("Valor A", { name: "valor-a", type: "number", step: "any", required: true, value: 3 });
  const b = labelInput("Valor B", { name: "valor-b", type: "number", step: "any", required: true, value: 2 });
  const actions = node("div", "demo-actions wide");
  const output = node("div", "demo-grid wide");
  const status = statusElement();
  actions.append(button("Executar operações", () => form.requestSubmit()));
  form.append(a.label, b.label, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const first = Number(a.input.value);
    const second = Number(b.input.value);
    if (!Number.isFinite(first) || !Number.isFinite(second)) {
      setStatus(status, "Informe dois valores numéricos válidos.", true);
      return;
    }
    output.replaceChildren(
      textCard("Aritmética", [`Soma: ${first + second}`, `Subtração: ${first - second}`, `Multiplicação: ${first * second}`, `Divisão: ${second === 0 ? "indefinida (divisão por zero)" : first / second}`]),
      textCard("Comparação", [`A > B: ${first > second}`, `A === B: ${first === second}`, `A !== B: ${first !== second}`]),
      textCard("Lógica", [`A e B positivos: ${first > 0 && second > 0}`, `A ou B positivo: ${first > 0 || second > 0}`])
    );
    setStatus(status, "Expressões avaliadas pelo JavaScript da página.");
  });
  section.append(form, status, output);
  content.append(section);
}

function renderTasks() {
  const section = panel("Minha lista");
  const status = statusElement();
  const tasks = readLocal("pc-tarefas-v1", [], status);
  const form = node("form", "demo-inline");
  const task = labelInput("Nova tarefa", { name: "tarefa", required: true, maxLength: 160, placeholder: "Ex.: Revisar o projeto" });
  const submit = node("button", "demo-button", "Adicionar");
  submit.type = "submit";
  form.append(task.label, submit);
  const list = node("ul", "demo-list");
  const actions = node("div", "demo-actions");
  const clear = button("Limpar concluídas", () => {
    const remaining = tasks.filter((item) => !item.done);
    tasks.splice(0, tasks.length, ...remaining);
    writeLocal("pc-tarefas-v1", tasks, status);
    render();
    setStatus(status, "Tarefas concluídas removidas.");
  }, "demo-button secondary");
  const reset = button("Reiniciar exemplos", () => {
    tasks.splice(0, tasks.length);
    writeLocal("pc-tarefas-v1", tasks, status);
    render();
    setStatus(status, "Lista reiniciada.");
  }, "demo-button secondary");
  actions.append(clear, reset);
  function render() {
    list.replaceChildren();
    tasks.forEach((item, index) => {
      const row = node("li", item.done ? "done" : "");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(item.done);
      checkbox.setAttribute("aria-label", `Marcar como ${item.done ? "pendente" : "concluída"}: ${item.text}`);
      checkbox.addEventListener("change", () => {
        item.done = checkbox.checked;
        writeLocal("pc-tarefas-v1", tasks, status);
        render();
      });
      row.append(checkbox, node("span", "", item.text));
      row.append(button("Remover", () => {
        tasks.splice(index, 1);
        writeLocal("pc-tarefas-v1", tasks, status);
        render();
        setStatus(status, "Tarefa removida.");
      }, "demo-button secondary"));
      list.append(row);
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const text = task.input.value.trim();
    if (!text) {
      setStatus(status, "Digite uma tarefa antes de adicionar.", true);
      return;
    }
    tasks.push({ text, done: false });
    if (writeLocal("pc-tarefas-v1", tasks, status)) {
      form.reset();
      render();
      setStatus(status, "Tarefa adicionada.");
    }
  });
  render();
  section.append(form, actions, status, list);
  content.append(section);
}

const studentSamples = [
  { name: "Registro 01", courses: ["QA", "Introdução à Programação"], grade: 9 },
  { name: "Registro 02", courses: ["C", "C++", "Cibersegurança"], grade: 7 },
  { name: "Registro 03", courses: ["Python", "Engenharia de Dados"], grade: 8 },
  { name: "Registro 04", courses: ["Análise de Sistemas", "Banco de Dados"], grade: 10 },
  { name: "Registro 05", courses: ["QA"], grade: 6 },
  { name: "Registro 06", courses: ["JavaScript", "Front-end"], grade: 8 }
];

function renderDataExplorer() {
  const section = panel("Filtros de demonstração");
  const courseList = [...new Set(studentSamples.flatMap((record) => record.courses))].sort();
  const course = labeledSelect("Curso", [["", "Todos"], ...courseList.map((value) => [value, value])]);
  const minGrade = labelInput("Nota mínima", { name: "nota-minima", type: "number", min: 0, max: 10, step: 1, value: 0 });
  const search = labelInput("Buscar registro", { name: "buscar-registro", type: "search", placeholder: "Ex.: Registro 01" });
  const filters = node("div", "demo-form");
  filters.append(course.label, minGrade.label, search.label);
  const list = node("div", "demo-grid");
  const count = statusElement();
  function render() {
    const query = search.input.value.trim().toLocaleLowerCase("pt-BR");
    const minimum = Number(minGrade.input.value) || 0;
    const filtered = studentSamples.filter((record) => (!course.select.value || record.courses.includes(course.select.value)) && record.grade >= minimum && record.name.toLocaleLowerCase("pt-BR").includes(query)).sort((a, b) => b.grade - a.grade);
    list.replaceChildren(...filtered.map((record) => textCard(record.name, [`Nota: ${record.grade}`, `Cursos: ${record.courses.join(", ")}`])));
    setStatus(count, `${filtered.length} de ${studentSamples.length} registros sintéticos.`);
  }
  course.select.addEventListener("change", render);
  minGrade.input.addEventListener("input", render);
  search.input.addEventListener("input", render);
  render();
  section.append(filters, count, list);
  content.append(section);
}

function renderAlgorithms() {
  const sequencePanel = panel("Próximo número");
  const sequenceForm = node("form", "demo-form");
  const last = labelInput("Último número", { name: "ultimo-numero", type: "number", step: "any", required: true, value: 20 });
  const step = labelInput("Passo", { name: "passo", type: "number", step: "any", required: true, value: 5 });
  const sequenceStatus = statusElement();
  const actions = node("div", "demo-actions wide");
  actions.append(button("Calcular próximo", () => sequenceForm.requestSubmit()));
  sequenceForm.append(last.label, step.label, actions);
  sequenceForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const a = Number(last.input.value);
    const b = Number(step.input.value);
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      setStatus(sequenceStatus, "Informe números válidos.", true);
      return;
    }
    setStatus(sequenceStatus, `Próximo valor: ${a + b}. No exercício original, 5, 10, 15, 20 segue com passo 5.`);
  });
  sequencePanel.append(sequenceForm, sequenceStatus);

  const palindromePanel = panel("Verificar palíndromo");
  const palindromeForm = node("form", "demo-inline");
  const word = labelInput("Texto", { name: "palindromo", required: true, maxLength: 200, value: "Ame a ema" });
  const palindromeSubmit = node("button", "demo-button", "Verificar");
  palindromeSubmit.type = "submit";
  const palindromeStatus = statusElement();
  palindromeForm.append(word.label, palindromeSubmit);
  palindromeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const normalized = word.input.value.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
    if (!normalized) {
      setStatus(palindromeStatus, "Digite ao menos uma letra ou número.", true);
      return;
    }
    const reverse = [...normalized].reverse().join("");
    setStatus(palindromeStatus, normalized === reverse ? "É um palíndromo." : "Não é um palíndromo.");
  });
  palindromePanel.append(palindromeForm, palindromeStatus, node("p", "demo-help", "A implementação corrige o erro de variável no exercício original e ignora espaços, acentos e pontuação."));

  const membershipPanel = panel("Verificar item na lista");
  const membershipForm = node("form", "demo-inline");
  const values = labelInput("Itens separados por vírgula", { name: "itens-lista", required: true, value: "QA, JavaScript, Cypress" });
  const search = labelInput("Item procurado", { name: "item-procurado", required: true, value: "QA" });
  const membershipSubmit = node("button", "demo-button", "Verificar");
  membershipSubmit.type = "submit";
  const membershipStatus = statusElement();
  membershipForm.append(values.label, search.label, membershipSubmit);
  membershipForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const parts = values.input.value.split(",").map((part) => part.trim());
    if (!parts.length || parts.some((part) => !part) || !search.input.value.trim()) {
      setStatus(membershipStatus, "Informe uma lista e um item para procurar.", true);
      return;
    }
    const found = parts.includes(search.input.value.trim());
    setStatus(membershipStatus, found ? "O item está na lista." : "O item não está na lista.");
  });
  membershipPanel.append(membershipForm, membershipStatus, node("p", "demo-help", "A verificação usa includes(), como no arquivo soma.js do projeto."));
  content.append(sequencePanel, palindromePanel, membershipPanel);
}

function renderClients() {
  const section = panel("Validar cliente");
  const form = node("form", "demo-form");
  const name = labelInput("Nome", { name: "nome", required: true, maxLength: 100, autocomplete: "name" });
  const email = labelInput("E-mail", { name: "email", type: "email", required: true, maxLength: 160, autocomplete: "email" });
  const actions = node("div", "demo-actions wide");
  const status = statusElement();
  actions.append(button("Validar", () => form.requestSubmit()));
  form.append(name.label, email.label, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (!name.input.value.trim()) {
      setStatus(status, "O nome não pode ser vazio.", true);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.input.value.trim())) {
      setStatus(status, "O e-mail não é válido.", true);
      return;
    }
    setStatus(status, "Validação aprovada. Nenhum cliente foi enviado ou gravado.");
  });
  section.append(form, status);
  content.append(section);
}

function renderScenarios() {
  const section = panel("Desafio de surfe");
  const form = node("form", "demo-form");
  const wave = labelInput("Altura da onda (m)", { name: "altura-onda", type: "number", min: 0, max: 100, step: 1, value: 30, required: true });
  const balance = labelInput("Equilíbrio (0–100)", { name: "equilibrio", type: "number", min: 0, max: 100, step: 1, value: 85, required: true });
  const actions = node("div", "demo-actions wide");
  const status = statusElement();
  actions.append(button("Avaliar cenário", () => form.requestSubmit()));
  form.append(wave.label, balance.label, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const height = Number(wave.input.value);
    const skill = Number(balance.input.value);
    if (!Number.isFinite(height) || !Number.isFinite(skill) || height < 0 || skill < 0 || skill > 100) {
      setStatus(status, "Altura e equilíbrio fora dos limites.", true);
      return;
    }
    const result = height >= 30 && skill >= 80
      ? "Conseguiu descer a onda com controle."
      : height >= 30
        ? "Perdeu o equilíbrio na onda gigante."
        : "Surfou a onda sem grandes dificuldades.";
    setStatus(status, `Resultado condicional: ${result}`);
  });
  section.append(form, status, node("p", "demo-help", "Condições baseadas no exercício: onda ≥ 30 m e equilíbrio ≥ 80."));

  const fight = panel("Uma troca de golpes · exemplo de lógica");
  const fightResult = statusElement();
  fight.append(node("p", "demo-help", "O script de origem aplica 25 pontos de dano a Garcia e 20 a Diego em uma rodada fixa."));
  fight.append(button("Executar rodada de exemplo", () => {
    const diegoEnergy = 100 - 20;
    const garciaEnergy = 100 - 25;
    setStatus(fightResult, `Diego Lopes: ${diegoEnergy} de energia · Garcia: ${garciaEnergy} · resultado da condição original: Diego Lopes vence.`);
  }));
  fight.append(fightResult);
  content.append(section, fight);
}

function renderPoo() {
  const section = panel("Classe Pessoa · estado de demonstração");
  const form = node("form", "demo-form");
  const name = labelInput("Nome", { name: "nome", required: true, value: "Ana" });
  const age = labelInput("Idade atual", { name: "idade", type: "number", min: 0, max: 130, step: 1, required: true, value: 36 });
  const role = labelInput("Cargo", { name: "cargo", required: true, value: "Assistente Júnior" });
  const nextAge = labelInput("Nova idade", { name: "nova-idade", type: "number", min: 0, max: 130, step: 1, required: true, value: 37 });
  const newRole = labelInput("Novo cargo", { name: "novo-cargo", value: "Assistente Pleno" });
  const status = statusElement();
  const actions = node("div", "demo-actions wide");
  actions.append(button("Aplicar atualização", () => form.requestSubmit()));
  form.append(name.label, age.label, role.label, nextAge.label, newRole.label, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const oldAge = Number(age.input.value);
    const updatedAge = Number(nextAge.input.value);
    if (!name.input.value.trim() || !role.input.value.trim() || updatedAge <= oldAge) {
      setStatus(status, "A nova idade deve ser maior que a idade atual; preencha também nome e cargo.", true);
      return;
    }
    age.input.value = String(updatedAge);
    const previousRole = role.input.value;
    if (newRole.input.value.trim()) role.input.value = newRole.input.value.trim();
    setStatus(status, `${name.input.value.trim()} · idade atualizada para ${updatedAge}; promoção registrada de ${previousRole} para ${role.input.value}.`);
  });
  section.append(form, status, node("p", "demo-help", "A origem contém exercícios de classes/herança em Python; este formulário ilustra os atributos e a regra de atualização, sem executar Python."));
  content.append(section);
}

function renderEvents() {
  const section = panel("Eventos de clique");
  const grid = node("div", "demo-grid");
  const status = statusElement();
  const clickers = [
    { message: "HI!!!", label: "Click Me" },
    { message: "Please Stop Clicking Me!", label: "do not click" }
  ];
  clickers.forEach((item) => {
    let count = 0;
    const card = node("article", "demo-card");
    card.append(node("h3", "", item.label));
    const countText = node("p", "", "Cliques: 0");
    card.append(countText, button(item.label, () => {
      count += 1;
      countText.textContent = `Cliques: ${count}`;
      setStatus(status, item.message);
    }));
    grid.append(card);
  });
  const formPanel = panel("Evento de envio");
  const form = node("form", "demo-inline");
  const input = labelInput("Mensagem", { name: "mensagem", required: true, maxLength: 120, value: "SUBMITTED THE FORM" });
  const submit = node("button", "demo-button", "Enviar formulário");
  submit.type = "submit";
  form.append(input.label, submit);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    setStatus(status, `Evento submit recebido: ${input.input.value.trim()}`);
  });
  formPanel.append(form);
  section.append(grid, status);
  content.append(section, formPanel);
}

const stays = [
  { id: 129031, name: "Desert Yurt", rating: 4.9, price: 150 },
  { id: 129331, name: "Lune Mountain Cabin", rating: 4.8, price: 250 },
  { id: 129032, name: "Cactus Retreat", rating: 4.75, price: 300 },
  { id: 129033, name: "Redwood Treehouse Escape", rating: 4.9, price: 120 },
  { id: 129034, name: "Oceanview Condo", rating: 4.7, price: 140 },
  { id: 129035, name: "Gold Miner Campground", rating: 4.69, price: 96 }
];

function renderStays() {
  const section = panel("Acomodações do projeto");
  const filters = node("div", "demo-form");
  const search = labelInput("Buscar acomodação", { name: "busca", type: "search" });
  const maxPrice = labelInput("Preço máximo por noite ($)", { name: "preco-maximo", type: "number", min: 0, step: 1, placeholder: "Sem limite" });
  const sort = labeledSelect("Ordenar por", [["rating", "Melhor avaliação"], ["price", "Menor preço"], ["name", "Nome"]]);
  filters.append(search.label, maxPrice.label, sort.label);
  const grid = node("div", "property-grid");
  function render() {
    const query = search.input.value.trim().toLocaleLowerCase("pt-BR");
    const max = maxPrice.input.value === "" ? Infinity : Number(maxPrice.input.value);
    const visible = stays.filter((stay) => stay.name.toLocaleLowerCase("pt-BR").includes(query) && stay.price <= max);
    visible.sort((a, b) => sort.select.value === "price" ? a.price - b.price : sort.select.value === "name" ? a.name.localeCompare(b.name) : b.rating - a.rating);
    grid.replaceChildren(...visible.map((stay) => textCard(stay.name, [`US$ ${stay.price} / noite`, `Avaliação: ${stay.rating} ★`, `Código: ${stay.id}`])));
    if (!visible.length) grid.append(node("p", "demo-help", "Nenhuma acomodação encontrada."));
  }
  search.input.addEventListener("input", render);
  maxPrice.input.addEventListener("input", render);
  sort.select.addEventListener("change", render);
  render();
  section.append(filters, grid);
  content.append(section);
}

function renderColors() {
  const section = panel("Grade com 25 células");
  const colors = ["#E53935", "#E91E63", "#9C27B0", "#673AB7", "#3F51B5", "#2196F3", "#03A9F4", "#00BCD4", "#009688", "#4CAF50", "#8BC34A", "#CDDC39", "#FFEB3B", "#FFC107", "#FF9800", "#FF5722"];
  const grid = node("div", "demo-color-grid");
  const cells = [];
  const randomColor = () => colors[Math.floor(Math.random() * colors.length)];
  for (let index = 0; index < 25; index += 1) {
    const cell = node("button", "demo-color");
    cell.type = "button";
    cell.setAttribute("aria-label", `Alterar cor da célula ${index + 1}`);
    cell.style.backgroundColor = randomColor();
    cell.addEventListener("click", () => {
      cell.style.backgroundColor = randomColor();
    });
    cells.push(cell);
    grid.append(cell);
  }
  const status = statusElement();
  const actions = node("div", "demo-actions");
  actions.append(button("Gerar novas cores", () => {
    cells.forEach((cell) => { cell.style.backgroundColor = randomColor(); });
    setStatus(status, "A grade recebeu novas cores.");
  }));
  section.append(grid, actions, status);
  content.append(section);
}

const cinemaMovies = [
  ["Batman: A Noite de Gotham", "Um vigilante encara pistas que surgem nas ruas chuvosas de Gotham.", "#17233b"],
  ["Batman: O Retorno", "Uma nova ameaça coloca o protetor da cidade diante de escolhas difíceis.", "#30223d"],
  ["Batman e a Cidade Sombria", "Uma aliança improvável tenta impedir o caos antes do amanhecer.", "#263b4d"],
  ["Batman: Ecos do Passado", "Segredos antigos voltam a assombrar a máscara mais famosa da cidade.", "#47344c"],
  ["Batman: O Último Sinal", "Um sinal no céu anuncia uma corrida contra o tempo em Gotham.", "#1f2d43"],
  ["Batman: Além da Máscara", "O herói descobre que coragem também significa pedir ajuda.", "#3b2b35"],
  ["Batman: Guardião da Noite", "Enquanto a cidade dorme, uma investigação leva a túneis esquecidos.", "#192633"],
  ["Batman: Coração de Aço", "Uma invenção perigosa desafia a engenhosidade do Cavaleiro das Trevas.", "#29354a"],
  ["Horizonte de Vidro", "Uma arquiteta encontra uma cidade secreta refletida entre nuvens.", "#c35437"],
  ["O Trem das Estrelas", "Dois irmãos embarcam em uma viagem que atravessa constelações.", "#496c99"],
  ["Cidade Submersa", "Mergulhadores exploram ruínas e despertam uma antiga lenda marítima.", "#197b8c"],
  ["A Última Canção", "Uma compositora retorna à sua cidade para escrever seu maior refrão.", "#a64c69"]
].map(([title, description, color], index) => ({ id: index + 1, title, description, color }));

function normalizeText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").trim();
}

function renderFilmSearch() {
  const section = panel("Catálogo local de filmes");
  const form = node("form", "demo-inline");
  const input = labelInput("Buscar filmes", { name: "busca-filmes", type: "search", placeholder: "Ex.: Gotham, Cidade, Trem" });
  const submit = node("button", "demo-button", "Buscar");
  submit.type = "submit";
  const clear = button("Limpar busca", () => {
    input.input.value = "";
    page = 1;
    render();
    input.input.focus();
  }, "demo-button secondary");
  const status = statusElement();
  const grid = node("div", "movie-grid");
  const pagination = node("div", "demo-actions");
  const pageSize = 6;
  let page = 1;
  function render() {
    const query = normalizeText(input.input.value);
    const filtered = query ? cinemaMovies.filter((movie) => normalizeText(`${movie.title} ${movie.description}`).includes(query)) : [];
    const pages = Math.ceil(filtered.length / pageSize);
    const shown = filtered.slice((page - 1) * pageSize, page * pageSize);
    grid.replaceChildren(...shown.map((movie) => {
      const card = node("article", "demo-card");
      const poster = node("div", "movie-poster", movie.title);
      poster.style.background = `linear-gradient(145deg, ${movie.color}, #14151b)`;
      const title = node("h3", "", movie.title);
      const description = node("p", "", movie.description);
      card.append(poster, title, description);
      return card;
    }));
    if (!query) setStatus(status, "Digite um termo para pesquisar no catálogo local.");
    else if (!filtered.length) setStatus(status, "Nenhum resultado encontrado.");
    else setStatus(status, `${filtered.length} filmes encontrados · página ${page} de ${pages}.`);
    pagination.replaceChildren();
    if (pages > 1) {
      const previous = button("← Anterior", () => { page -= 1; render(); }, "demo-button secondary");
      previous.disabled = page === 1;
      const next = button("Próxima →", () => { page += 1; render(); }, "demo-button secondary");
      next.disabled = page === pages;
      pagination.append(previous, node("span", "demo-help", `Página ${page} de ${pages}`), next);
    }
  }
  input.input.addEventListener("input", () => { page = 1; render(); });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    page = 1;
    render();
  });
  form.append(input.label, submit, clear);
  render();
  section.append(form, status, grid, pagination);
  content.append(section);
}

function renderGoldenMovies() {
  const movies = [
    { title: "The Matrix", color: "#18452e" },
    { title: "Inception", color: "#563b47" },
    { title: "Interstellar", color: "#3d4566" },
    { title: "The Godfather", color: "#5b3925" },
    { title: "Jurassic Park", color: "#355f41" }
  ];
  const section = panel("Recomendações do projeto");
  const search = labelInput("Buscar título", { name: "busca-titulo", type: "search", placeholder: "Digite parte do título" });
  const clear = button("Limpar", () => {
    search.input.value = "";
    render();
    search.input.focus();
  }, "demo-button secondary");
  const grid = node("div", "movie-grid");
  const status = statusElement();
  function render() {
    const query = normalizeText(search.input.value);
    const filtered = movies.filter((movie) => normalizeText(movie.title).includes(query));
    grid.replaceChildren(...filtered.map((movie) => {
      const card = textCard(movie.title, ["Título usado como recomendação na aplicação de origem."]);
      const poster = node("div", "movie-poster", movie.title);
      poster.style.background = `linear-gradient(145deg, ${movie.color}, #14151b)`;
      card.prepend(poster);
      return card;
    }));
    setStatus(status, filtered.length ? `${filtered.length} título(s) no catálogo local.` : "Nenhum título encontrado.");
  }
  search.input.addEventListener("input", render);
  section.append(search.label, clear, status, grid, node("p", "demo-help", "Títulos de exemplo usados como recomendações na interface de origem. Esta página não consulta OMDb nem outro serviço."));
  render();
  content.append(section);
}

const renderers = {
  "cadastro-produtos": renderProducts,
  imc: renderImc,
  cobol: renderCobol,
  "chinook-sql": renderSql,
  galeria: renderGallery,
  usuarios: renderUsers,
  nomes: renderNameBook,
  mensagens: renderMessages,
  horoscopo: renderHoroscope,
  biblioteca: renderLibrary,
  operadores: renderOperators,
  tarefas: renderTasks,
  dados: renderDataExplorer,
  algoritmos: renderAlgorithms,
  clientes: renderClients,
  cenarios: renderScenarios,
  poo: renderPoo,
  eventos: renderEvents,
  acomodacoes: renderStays,
  cores: renderColors,
  filmes: renderFilmSearch,
  "golden-movies": renderGoldenMovies
};

function renderProducts() {
  const section = panel("Gerenciar produtos");
  const status = statusElement();
  const rows = readLocal("pc-produtos-v1", [
    { id: "p1", name: "Caderno", price: 18.9, description: "Capa dura", quantity: 12 },
    { id: "p2", name: "Caneta", price: 4.5, description: "Ponta média", quantity: 30 }
  ], status);
  const form = node("form", "demo-form");
  const name = labelInput("Nome do produto", { name: "nome", required: true, maxLength: 100 });
  const price = labelInput("Preço (R$)", { name: "preco", type: "number", min: 0.01, step: "0.01", required: true });
  const description = labelInput("Descrição", { name: "descricao", maxLength: 250 });
  const quantity = labelInput("Quantidade", { name: "quantidade", type: "number", min: 0, max: 100000, step: 1, required: true, value: 0 });
  const actions = node("div", "demo-actions wide");
  const submit = node("button", "demo-button", "Adicionar produto");
  submit.type = "submit";
  const cancel = button("Cancelar edição", () => {
    form.dataset.editing = "";
    form.reset();
    submit.textContent = "Adicionar produto";
    cancel.hidden = true;
    setStatus(status, "Edição cancelada.");
  }, "demo-button secondary");
  cancel.hidden = true;
  actions.append(submit, cancel);
  form.append(name.label, price.label, description.label, quantity.label, actions);
  const tableSection = panel("Estoque local");
  const table = document.createElement("table");
  table.className = "demo-table";
  const head = document.createElement("thead");
  head.innerHTML = "<tr><th>Produto</th><th>Preço</th><th>Quantidade</th><th>Ações</th></tr>";
  const body = document.createElement("tbody");
  table.append(head, body);
  const tableScroll = node("div", "table-scroll");
  tableScroll.append(table);
  function persist(message) {
    if (writeLocal("pc-produtos-v1", rows, status)) setStatus(status, message);
  }
  function render() {
    body.replaceChildren();
    rows.forEach((item) => {
      const row = document.createElement("tr");
      const productCell = node("td");
      productCell.append(node("strong", "", item.name), node("br"), node("small", "", item.description || "Sem descrição"));
      const priceCell = node("td", "", new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(item.price));
      const quantityCell = node("td", "", String(item.quantity));
      const actionCell = node("td");
      const edit = button("Editar", () => {
        form.dataset.editing = item.id;
        name.input.value = item.name;
        price.input.value = item.price;
        description.input.value = item.description || "";
        quantity.input.value = item.quantity;
        submit.textContent = "Salvar alterações";
        cancel.hidden = false;
        name.input.focus();
      }, "demo-button secondary");
      const remove = button("Excluir", () => {
        const index = rows.findIndex((product) => product.id === item.id);
        if (index >= 0) rows.splice(index, 1);
        persist("Produto removido do estoque local.");
        render();
      }, "demo-button secondary");
      actionCell.append(edit, remove);
      row.append(productCell, priceCell, quantityCell, actionCell);
      body.append(row);
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = {
      name: name.input.value.trim(),
      price: Number(price.input.value),
      description: description.input.value.trim(),
      quantity: Number(quantity.input.value)
    };
    if (!data.name || !Number.isFinite(data.price) || data.price <= 0 || !Number.isInteger(data.quantity) || data.quantity < 0) {
      setStatus(status, "Confira nome, preço positivo e quantidade inteira não negativa.", true);
      return;
    }
    const editingId = form.dataset.editing;
    if (editingId) {
      const existing = rows.find((item) => item.id === editingId);
      if (!existing) {
        setStatus(status, "O produto selecionado não está mais disponível.", true);
        return;
      }
      Object.assign(existing, data);
      form.dataset.editing = "";
      submit.textContent = "Adicionar produto";
      cancel.hidden = true;
      persist("Produto atualizado.");
    } else {
      rows.push({ id: `p-${Date.now()}`, ...data });
      persist("Produto adicionado.");
    }
    form.reset();
    quantity.input.value = "0";
    render();
  });
  render();
  section.append(form, status);
  tableSection.append(tableScroll);
  content.append(section, tableSection);
}

function renderPage() {
  if (!root || !renderFrame()) return;
  const render = renderers[demoId];
  if (!render) {
    content.textContent = "Esta demonstração ainda não foi implementada.";
    return;
  }
  render();
  const note = node("p", "demo-help", demos[demoId].limitation);
  content.append(note, addOrigin());
}

renderPage();

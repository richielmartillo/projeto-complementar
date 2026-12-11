# Projetos Complementares

Portal estático de projetos de programação, lógica, frontend, APIs e dados encontrados nos repositórios públicos de `richielmartillo`. Cada card aponta para uma demonstração e para o código de origem auditado. O inventário completo, decisões e limitações estão em [`docs/inventario.md`](docs/inventario.md).

## Executar localmente

Não há dependências de produção ou etapa de build. Com Python instalado, abra o terminal na pasta do projeto e execute:

```powershell
py -m http.server 8000
```

No Windows, se `py` não estiver disponível, use:

```powershell
python -m http.server 8000
```

Abra `http://localhost:8000/` no navegador. Encerre o servidor com `Ctrl+C`.

Também é possível abrir `index.html` diretamente, mas um servidor HTTP local é recomendado para que caminhos relativos e módulos funcionem do mesmo modo que no GitHub Pages.

## Estrutura

```text
.
├── assets/gallery/       # Imagens da galeria de origem, sem metadados EXIF
├── demos/                # Páginas e lógica das demonstrações
├── docs/
│   ├── demos.md          # Origem e melhorias por demonstração
│   └── inventario.md     # Auditoria dos 75 repositórios públicos
├── app.js                # Catálogo, busca e filtros
├── index.html
└── styles.css
```

O portal não precisa de framework, serviço externo, API key ou banco de dados. As demos que representam sistemas originalmente executados no servidor informam claramente quando usam dados locais, não persistem no backend e não executam a tecnologia original.

## Publicação no GitHub Pages

O portal usa caminhos relativos e pode ser servido em `/projeto-complementar/`. A publicação não foi habilitada nesta alteração. Para publicar depois, nas configurações do repositório, escolha **Settings → Pages**, selecione a branch desejada e a pasta raiz (`/`). Nenhum workflow de publicação foi criado.

## Adicionar um projeto

1. Analise o repositório original, sua licença, README, dependências e ponto de entrada; registre a decisão e as limitações em `docs/inventario.md`.
2. Crie uma página própria em `demos/<slug>/index.html`, com layout responsivo, rótulos, validação, mensagens de estado e link de retorno relativo.
3. Use a lógica do projeto original; identifique explicitamente qualquer modo estático e não afirme que ele executa um backend, banco ou linguagem que não executa.
4. Adicione um item ao catálogo em `app.js`, com categoria, tecnologias verificadas, termos de busca, caminho relativo da demo e link real para o código de origem.
5. Teste o fluxo com o portal servido tanto na raiz como em uma subpasta `/projeto-complementar/`; confira teclado, links, console e layout estreito.

## Autoria e licença

A `LICENSE` MIT original deste repositório foi preservada sem alteração. As demos são adaptações independentes para fins educacionais; cada uma informa seu projeto de origem. Consulte o inventário para créditos, termos de uso documentados e código de origem que não foi copiado.

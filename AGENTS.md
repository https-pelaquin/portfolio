# Contexto do projeto

Este repositório contém uma landing page estática de portfólio pessoal, preparada para publicação no GitHub Pages. A página deve permanecer simples de manter, responsiva, acessível e fácil de ampliar com novos projetos e conteúdos.

## Stack

- HTML sem framework de renderização.
- LESS como fonte dos estilos.
- JavaScript com jQuery para navegação, animações, menu mobile e modal de projetos.
- Dependências de desenvolvimento gerenciadas por npm.
- Hospedagem prevista no GitHub Pages; use apenas caminhos relativos e recursos compatíveis com site estático.

## Arquivos principais

- `index.html`: estrutura, textos, navegação, seções, cards e modal.
- `styles/main.less`: fonte dos estilos e dos breakpoints.
- `css/main.css`: arquivo compilado; não editar manualmente.
- `js/main.js`: interações e dados exibidos no modal dos projetos.
- `assets/images/`: ilustrações e imagens dos projetos.

## Estrutura da página

A ordem atual das seções deve ser preservada, salvo pedido explícito:

1. `#inicio`: apresentação principal e hero.
2. `#sobre-mim`: história, perfil e informações rápidas.
3. `#projetos`: Atlas Finance em destaque e grade expansível para os demais cards.
4. `#trabalhos-entregues`: links para trabalhos publicados fora do GitHub.
5. `#contato`: contato e redes sociais.

Os links do menu precisam continuar sincronizados com os IDs das seções e com o indicador de navegação ativa.

## Identidade visual

- Direção visual: minimalista, clean, editorial e dark.
- Fundo principal: `#181818`.
- Superfícies: `#242424` e `#2a2a2a`.
- Texto principal: `#f4f4f1`.
- Texto secundário: `#b3b3b0`.
- Bordas: `#454545`.
- Destaque frio e discreto: `#d4dfe4`.
- Manter contraste suficiente, bastante espaço em branco e tipografia de grande escala.
- Imagens claras devem aparecer integradas às superfícies, sem molduras ou fundos pretos que destoem da paleta.
- As animações de entrada usam a classe `.reveal` e devem respeitar a leitura natural da página.

## Projetos e modal

- O card Atlas Finance permanece como item em destaque.
- Os demais cards ficam dentro de `.projects-grid__list`, cuja grade usa `auto-fit` para aceitar novos itens sem alterar o layout.
- Para adicionar um projeto, criar o card em `index.html` e adicionar o objeto correspondente em `projects`, dentro de `js/main.js`.
- O valor de `data-project` no card deve ser igual à chave do projeto no JavaScript.
- Todo projeto precisa de título, categoria, descrição, stack, imagem, texto alternativo e link.
- Preservar fechamento por botão, clique no overlay e tecla Escape, além do gerenciamento de foco do modal.

## Responsividade e acessibilidade

- Conferir pelo menos desktop largo e mobile próximo de `390px`.
- O menu mobile muda de comportamento no breakpoint de `820px`.
- Não introduzir rolagem horizontal.
- Manter textos alternativos, rótulos ARIA, foco visível e navegação por teclado.
- Respeitar `prefers-reduced-motion` ao criar ou alterar animações.

## Convenções de implementação

- Escrever código simples e de fácil leitura humana.
- Usar comentários apenas quando um trecho realmente complexo precisar de contexto.
- Ao criar novos blocos de código, manter um nível adicional de indentação conforme o padrão atual dos arquivos.
- Reutilizar tokens, componentes e padrões existentes antes de criar variações novas.
- Evitar dependências adicionais quando HTML, LESS ou jQuery já resolverem o problema com clareza.
- Não inserir segredos, APIs privadas ou recursos que dependam de backend.
- Preservar mudanças existentes que não façam parte da tarefa atual.

## Comandos

```bash
npm install
npm run build:css
npm run watch:css
npm start
```

Depois de qualquer alteração em `styles/main.less`, executar `npm run build:css` e versionar também `css/main.css`.

## Validação antes de concluir

- Compilar o LESS sem erros.
- Abrir o site por um servidor estático, evitando validar apenas com `file://`.
- Testar navegação, menu mobile, animações, cards, modal e links externos.
- Verificar console do navegador, responsividade e ausência de overflow horizontal.
- Confirmar que todos os caminhos funcionam em uma hospedagem estática do GitHub Pages.
- Acessar a página em `http://localhost:5500`.

## Conteúdo provisório

Ainda existem textos, links e dados de exemplo, incluindo lorem ipsum, `+X anos` e URLs genéricas do GitHub. Não tratar esses valores como conteúdo final sem confirmação do proprietário do portfólio.

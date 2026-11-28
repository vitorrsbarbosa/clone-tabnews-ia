# AGENTS.md

## Sobre o projeto

**clone-tabnews-ia**: reimplementação do [TabNews](https://tabnews.com.br) (site brasileiro de conteúdos e discussões sobre tecnologia) construída com agentes de IA. Licença MIT.

## Stack

- Next.js com App Router (pasta `app/`)
- React
- JavaScript puro (sem TypeScript)

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: roda o build de produção
- `npm run lint`: roda o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos

Um hook de pre-commit (Husky + lint-staged) roda `eslint --fix` e `prettier --write` nos arquivos staged. Erros do ESLint bloqueiam o commit.

## Convenções

- Idioma: interface, código do domínio, mensagens de commit e documentação em português.
- Estilos: inline via `style={{ ... }}`.
- Componentes: `export default function` com nome em PascalCase.
- Mensagens de commit: verbo no presente da 3ª pessoa, ex.: "Migra site para Next.js".

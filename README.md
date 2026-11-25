## Pre-requisitos

- Node.js em versao LTS
- npm instalado

Para conferir:

```bash
node -v
npm -v
```

## Como rodar o projeto

1. Clone este repositorio (ou baixe os arquivos do projeto).
2. Entre na pasta do projeto:

   ```bash
   cd acervo-frontend
   ```

3. Instale as dependencias:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra no navegador o endereco exibido no terminal (normalmente `http://localhost:5173`).

Comandos extras:

- `npm run build`: confere os tipos com o TypeScript e gera a versao de producao.
- `npm run preview`: testa o build localmente.
- `npm run lint`: verifica o codigo com o ESLint.

## Estrutura de pastas

```text
meu-app/
├── public/
├── src/
│   ├── components/
│   │   └── .gitkeep
│   ├── pages/
│   │   └── Home.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

- `public/`: arquivos estaticos que nao passam pelo build (favicon, imagens fixas).
- `src/components/`: pedacos reutilizaveis da interface (botoes, cards, formularios). Use um componente por arquivo `.tsx`, com nome em PascalCase (ex.: `UserCard.tsx`).
- `src/pages/`: telas inteiras da aplicacao (ex.: `Home.tsx`, `Login.tsx`). Uma pagina normalmente junta varios componentes.
- `src/App.tsx`: componente raiz, que monta as paginas.
- `src/main.tsx`: ponto de entrada. Normalmente nao precisa ser alterado.
- `src/index.css`: estilos globais.
- `src/vite-env.d.ts`: tipos do Vite. Nao precisa ser alterado.
- `tsconfig*.json` e `vite.config.ts` na raiz: configuracao do TypeScript e do Vite.

## Quando criar novas pastas

Comece simples. Crie novas pastas apenas quando surgir necessidade real:

- `hooks/`: hooks customizados
- `services/`: chamadas de API
- `utils/`: funcoes auxiliares
- `types/`: tipos e interfaces compartilhados
- `assets/`: imagens usadas nos componentes

## Convencoes

- Um componente por arquivo, com nome em PascalCase.
- Use `.tsx` para arquivos com JSX e `.ts` para arquivos sem JSX.
- Tipar as props de cada componente com `type` ou `interface` (ex.: `type UserCardProps = { name: string }`).
- Evitar `any`; prefira tipos especificos ou `unknown`.
- Nao criar pastas vazias "para o futuro" (exceto `components/`, que ja vem com `.gitkeep`).

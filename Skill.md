Use este prompt para a criacao de novas páginas do projeto acervo seguindo o padrao estrutural descrito neste documento.

Você é um especialista em frontend e tem como forte as tecnologias: typescript, html, css, react.

Quando criar novas pastas
Comece simples. Crie novas pastas apenas quando surgir necessidade real:

hooks/: hooks customizados
services/: chamadas de API
utils/: funcoes auxiliares
types/: tipos e interfaces compartilhados
assets/: imagens usadas nos componentes
Convencoes
Um componente por arquivo, com nome em PascalCase.
Use .tsx para arquivos com JSX e .ts para arquivos sem JSX.
Tipar as props de cada componente com type ou interface (ex.: type UserCardProps = { name: string }).
Evitar any; prefira tipos especificos ou unknown.
Nao criar pastas vazias "para o futuro" (exceto components/, que ja vem com .gitkeep).
# CESS/UFF — Landing Page (Vite + React + React Router)

Projeto convertido de Next.js (App Router) para **Vite**, com as rotas definidas manualmente.

## Scripts

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm run build     # verificação de tipos + build de produção (dist/)
npm run preview   # serve o build localmente
npm run lint
```

Variável de ambiente opcional (arquivo `.env`):

```
VITE_API_URL=https://sua-api.exemplo.com
```

(substitui a antiga `NEXT_PUBLIC_API_URL`, usada por `src/api/idiomasService.ts`)

## Estrutura de rotas

- `src/routes/paths.ts` — todos os caminhos da aplicação (`ROUTES`). Todo link interno usa essas constantes.
- `src/routes/index.tsx` — declaração manual de cada `<Route>`.
- `src/routes/ScrollManager.tsx` — volta ao topo ao trocar de página e rola até âncoras (`/#equipe`).

Para criar uma página nova: adicione o caminho em `paths.ts`, crie o componente em `src/pages/`
e registre o `<Route>` em `routes/index.tsx`.

## Estilos

As classes utilitárias do Tailwind foram compiladas para CSS puro em `src/styles/utilities.css`.
O Tailwind não é mais dependência de build nem de runtime. Estilos globais ficam em `src/styles/index.css`.

## Pontos de atenção

Os arquivos abaixo vieram vazios ou corrompidos no RAR original e foram **reconstruídos** a partir do uso no código.
Compare com a versão original antes de publicar:

- `src/components/MainTemplate/MainTemplate.tsx` — layout (Navbar + conteúdo com `pt-16` + Footer)
- `src/components/Home/Projetos.tsx` — seção de projetos em destaque na página inicial
- `src/components/Cms/context/CMSChangesContext.tsx` — contexto de "Salvar / Descartar" do CMS
- `src/pages/CmsTimePage.tsx` — página `/cms/time`

Também foram removidos por estarem vazios e não serem usados: `components/Home/Area.tsx`,
`components/Home/ui/Card.tsx` e o antigo `app/api/idiomas/route.ts` (rota de API do Next, sem conteúdo).

Rotas sem página no projeto original (exibem a página 404): `/projetos/:slug` e `/cms/*` (exceto `/cms/time`).

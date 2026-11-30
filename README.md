# LJR Assessoria

Base institucional e comercial em React, Next.js App Router e TypeScript. A estrutura usa renderização estática das rotas sempre que possível e componentes de servidor por padrão.

## Desenvolvimento

Node.js 22 ou superior.

```bash
npm install
npm run dev
npm run check
```

Acesse http://localhost:3000. Para produção, execute npm run build e npm start.

## Desenvolvimento com Docker

No Docker Desktop, execute uma vez na raiz do projeto:

```bash
docker compose up -d --build
docker compose logs -f ljrassessoria
```

Acesse http://localhost:3000. O Compose padrão usa Next.js em modo de desenvolvimento
com Fast Refresh e Webpack em polling para detectar alterações também no Windows.
A pasta do projeto é montada diretamente no container; dependências Linux e cache
do Next.js ficam em volumes separados.

Com o container em execução, alterações em componentes, estilos e páginas,
inclusive após `git pull` ou troca de branch, são detectadas automaticamente.
Não é necessário reconstruir a imagem ou reiniciar o container para alterações
normais de código. Para mudanças em dependências, execute
`docker compose exec ljrassessoria npm install --include=dev` e reinicie o serviço
se necessário. Alterações no Dockerfile ou na configuração do Compose exigem
`docker compose up -d --build` novamente.

## Produção com Docker

O Dockerfile original permanece dedicado à compilação standalone de produção.
Use explicitamente o Compose de produção (em vez do ambiente de desenvolvimento):

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

Os dois ambientes usam a porta 3000 e o mesmo nome de container, portanto
não devem ser executados simultaneamente. O ambiente de desenvolvimento é
exposto somente no localhost.

## Arquitetura

- src/app: rotas, layouts, metadados, robots e sitemap.
- src/sections: uma seção por arquivo, com dobras compartilhadas.
- src/components: layout, UI, conversão, SEO e templates.
- src/content: conteúdo separado da apresentação.
- src/config: identidade, navegação e contatos.
- src/lib: funções de SEO e contato.
- src/styles: tokens e base responsiva.
- public/images: ativos oficiais.

## Preparação para lançamento

Copie .env.example para .env.local. Configure a URL HTTPS final, telefone comercial com DDI e DDD, Instagram e caminhos locais da logo e imagem social quando confirmados. Não use contatos de exemplo. O site inicia com noindex e robots bloqueado; somente ative NEXT_PUBLIC_SITE_INDEXABLE=true após validar conteúdo, links, dados legais e domínio. Robots não é controle de acesso: use proteção de ambiente se necessário.

Operadoras e depoimentos não são renderizados enquanto os dados autorizados estiverem vazios. Blog e privacidade têm rotas preliminares noindex; publicar conteúdo e política revisados antes do lançamento. O formulário não coleta dados pessoais nem envia para CRM: abre o WhatsApp configurado com a intenção escolhida.

A identidade visual desta etapa é uma fundação, não o layout final. Inserir fotos profissionais, logo oficial, imagens sociais e revisar o design de cada dobra antes da publicação.

## Qualidade

npm run lint, npm run typecheck e npm run build. Conferir títulos únicos, metadados, schema, navegação por teclado, layout em 320/375/768/1440 px, links reais e Core Web Vitals após implementação dos ativos. Não há rastreadores de terceiros instalados.

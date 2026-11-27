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

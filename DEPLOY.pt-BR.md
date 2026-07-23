# Guia de Implantação (Deploy) — E-mail Temporário

Este guia mostra como publicar **a sua própria instância** deste serviço de e-mail
temporário, do zero, usando a **Cloudflare** (camada gratuita) e um domínio
registrado no **Hostinger** (ou em qualquer registrador).

> ⚠️ **Importante entender a arquitetura.** Este projeto **roda na Cloudflare**, não
> em um servidor/VPS do Hostinger. O Hostinger é apenas o **registrador do domínio**.
> O recebimento de e-mails depende do **Cloudflare Email Routing**, o backend roda em
> **Cloudflare Workers**, o banco é o **Cloudflare D1** e o frontend fica no
> **Cloudflare Pages**. Portanto, o domínio precisa ter os **nameservers apontados
> para a Cloudflare**.

## O que foi personalizado nesta versão

- **Idioma:** interface e mensagens em **português do Brasil** por padrão.
- **Removido:** Telegram (bot/mini app), Resend, anexos em S3/R2 e extração por IA.
- **Envio de e-mail:** feito pelo **binding `SEND_MAIL`** da Cloudflare (Email Routing)
  ou por **SMTP próprio** (variável `SMTP_CONFIG`).
- **Extração de código de verificação:** feita por **regex embutido** (sem IA/custo).

---

## Pré-requisitos

- Conta na **Cloudflare** (gratuita): <https://dash.cloudflare.com>
- Um **domínio** (ex.: registrado no Hostinger)
- **Node.js 20+** e **pnpm 10+** na sua máquina
- **Wrangler** (CLI da Cloudflare) — já vem como dependência do projeto
- Autenticação do Wrangler: `npx wrangler login` (ou um **API Token**)

---

## Passo 1 — Apontar o domínio para a Cloudflare

1. No painel da Cloudflare, clique em **Add a site** e informe o seu domínio.
2. A Cloudflare vai listar **2 nameservers** (ex.: `xxx.ns.cloudflare.com`).
3. No **Hostinger** → *Domínios* → *DNS / Nameservers*, troque para **nameservers
   personalizados** e cole os dois nameservers da Cloudflare.
4. Aguarde a propagação (de minutos a algumas horas). O status na Cloudflare fica
   **Active** quando concluir.

## Passo 2 — Ativar o Email Routing

1. Cloudflare → seu domínio → **Email** → **Email Routing** → **Get started**.
2. A Cloudflare adiciona automaticamente os registros **MX** e **SPF** necessários.
3. Deixe esta aba aberta — no Passo 5 vamos direcionar os e-mails para o Worker.

## Passo 3 — Criar o banco de dados D1

Na pasta `worker/`:

```bash
cd worker
npx wrangler d1 create meu-temp-email
```

Anote o `database_id` retornado — ele vai no `wrangler.toml`.

## Passo 4 — Configurar o `wrangler.toml`

Copie o template e edite os valores:

```bash
cp wrangler.toml.template wrangler.toml
```

Ajuste no mínimo:

- `DOMAINS` e `DEFAULT_DOMAINS` → o(s) seu(s) domínio(s), ex.: `["seudominio.com"]`
- `JWT_SECRET` → um segredo forte e único: `openssl rand -base64 32`. Em produção, prefira defini-lo como **segredo** (fora do `wrangler.toml`) com `wrangler secret put JWT_SECRET`
- `ADMIN_PASSWORDS` → sua senha de administrador (descomente a linha)
- Bloco `[[d1_databases]]` → `database_name` e `database_id` do Passo 3
- (Opcional) descomente o bloco `send_email = [{ name = "SEND_MAIL" }]` para permitir envio
- (Opcional) descomente o bloco `[[kv_namespaces]]` e crie um KV
  (`npx wrangler kv namespace create KV`) se for usar códigos por e-mail/webhook

## Passo 5 — Publicar o Worker (backend) e ligar o Email Routing

```bash
cd worker
pnpm install
pnpm run deploy
```

Depois do deploy:

1. Cloudflare → **Email Routing** → **Routes** (ou **Routing rules**).
2. Em **Catch-all address**, defina a ação **Send to a Worker** e escolha o Worker
   publicado (`cloudflare_temp_email`). Assim, todo e-mail recebido no domínio é
   entregue ao serviço.

### Inicializar o banco

Abra o painel admin do frontend (após o Passo 6), vá em **Banco de dados** e clique
em **Inicializar**. Alternativamente, aplique o schema manualmente:

```bash
npx wrangler d1 execute meu-temp-email --remote --file=../db/schema.sql
```

## Passo 6 — Publicar o Frontend (Cloudflare Pages)

Na pasta `frontend/`, configure a URL da API (o endereço do seu Worker):

```bash
cd frontend
cp .env.example .env.prod
# edite VITE_API_BASE=https://<seu-worker>.workers.dev  (ou o domínio custom da API)
pnpm install
pnpm run deploy          # publica no Cloudflare Pages
```

> Dica: para um domínio de API bonito (ex.: `api.seudominio.com`), adicione um
> `route` com `custom_domain = true` no `wrangler.toml` e use esse endereço no
> `VITE_API_BASE`.

## Passo 7 — Envio de e-mails (opcional) e autenticação de domínio

- **Receber** e-mails já funciona pelo Email Routing (Passos 2 e 5).
- **Enviar** e-mails exige um método:
  - **Binding `SEND_MAIL`** (Email Routing) — descomente `send_email` no `wrangler.toml`.
    Só é possível enviar para **endereços verificados** no Email Routing.
  - **SMTP próprio** — configure `SMTP_CONFIG` com host/porta/credenciais. Por conter senha, prefira defini-lo como **segredo**: `wrangler secret put SMTP_CONFIG`.
- Para **boa entregabilidade** ao enviar, configure no DNS: **SPF**, **DKIM** e **DMARC**
  do provedor de envio.

## Passo 8 — Primeiro acesso

- Acesse o frontend publicado. A interface abre em **português**.
- Entre no painel **Admin** com a senha definida em `ADMIN_PASSWORDS`.
- Se ainda não inicializou o banco, use **Banco de dados → Inicializar**.

---

## Alternativa: deploy automático via GitHub Actions

O repositório já traz workflows (`.github/workflows/`) que publicam backend e frontend
ao criar uma **tag**. Configure estes *secrets* no GitHub:

| Secret | Descrição |
|--------|-----------|
| `CLOUDFLARE_ACCOUNT_ID` | ID da sua conta Cloudflare |
| `CLOUDFLARE_API_TOKEN` | API Token com permissão de Workers/Pages/D1 |
| `BACKEND_TOML` | Conteúdo completo do seu `worker/wrangler.toml` |
| `FRONTEND_ENV` | Conteúdo do `.env.prod` do frontend |
| `FRONTEND_NAME` | Nome do projeto no Cloudflare Pages |
| `USE_WORKER_ASSETS` | (opcional) publicar o frontend junto ao Worker |

Depois, crie uma tag (ex.: `git tag v1.0.0 && git push --tags`) para disparar o build/deploy.

---

## Solução de problemas

- **Não recebo e-mails:** confirme que o domínio está **Active** na Cloudflare, que o
  **Email Routing** está ativo e que o **Catch-all** aponta para o Worker.
- **Erro `DB not available`:** o `database_id` no `wrangler.toml` está errado ou o banco
  não foi inicializado.
- **Erro `JWT_SECRET not set`:** defina um `JWT_SECRET` real no `wrangler.toml`.
- **Frontend não fala com a API:** verifique `VITE_API_BASE` no `.env.prod`.

# E-mail Temporário (Cloudflare)

Um serviço de **e-mail temporário** completo, rodando inteiramente na
infraestrutura gratuita da **Cloudflare**. Interface e mensagens em
**português do Brasil**.

> Projeto para fins de aprendizado e uso pessoal. Não o utilize para
> atividades ilícitas.

## Recursos

- **Gratuito** — roda na camada gratuita da Cloudflare (Workers, Pages, D1, Email Routing).
- **Alto desempenho** — análise de e-mail em Rust/WASM.
- **Interface moderna** — responsiva, tema claro/escuro, em português.
- **Caixas anônimas** — crie um endereço e receba/leia e-mails na hora.
- **Senha de endereço** — proteja um endereço para reavê-lo depois.
- **Contas de usuário** — login por senha, **OAuth2** e **Passkey/WebAuthn**.
- **Envio de e-mail** — pelo binding `SEND_MAIL` da Cloudflare ou por **SMTP próprio**.
- **Extração de código de verificação** — por regex embutido (sem IA, sem custo).
- **Encaminhamento**, **resposta automática**, **webhooks** e **painel administrativo**.
- **Cliente de e-mail** — suporte a SMTP/IMAP via proxy (`smtp_proxy_server/`).

## Implantação (Deploy)

Passo a passo completo em **[DEPLOY.pt-BR.md](DEPLOY.pt-BR.md)** — cobre desde
apontar o domínio para a Cloudflare até publicar backend e frontend.

## Estrutura do projeto

| Pasta | Descrição |
|-------|-----------|
| `worker/` | Backend em Cloudflare Workers (framework Hono) |
| `frontend/` | Interface em Vue 3 + Naive UI (Cloudflare Pages) |
| `mail-parser-wasm/` | Analisador de e-mail em Rust/WASM |
| `smtp_proxy_server/` | Proxy SMTP/IMAP (Python) para clientes de e-mail |
| `db/` | Esquema e migrações do banco (Cloudflare D1) |
| `e2e/` | Testes ponta a ponta (Playwright) |

## Desenvolvimento

Dentro de cada subpasta, use `pnpm`:

```bash
# Backend
cd worker && pnpm install && pnpm dev

# Frontend
cd frontend && pnpm install && pnpm dev
```

## Créditos

Baseado no projeto de código aberto
[dreamhunter2333/cloudflare_temp_email](https://github.com/dreamhunter2333/cloudflare_temp_email)
(licença MIT), com personalizações: interface em português do Brasil e remoção das
integrações de Telegram, Resend, anexos S3/R2 e extração por IA.

## Licença

[MIT](LICENSE)

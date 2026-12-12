# Turbo Panda

Plataforma de infraestrutura digital em Next.js 14, React 18 e TypeScript.

## Rotas criadas

- Landing pública: /
- Autenticação: /login, /register, /forgot-password
- Área do cliente: /dashboard, /dashboard/hosting, /dashboard/vps, /dashboard/domains, /dashboard/automations
- Catálogo: /plans
- Indicações e afiliados: /referrals, /affiliate
- Conta: /billing, /support, /account
- Administração: /admin, /admin/customers, /admin/services, /admin/plans, /admin/integrations, /admin/orders, /admin/support, /admin/audit

## Configuração necessária na Vercel

Defina estas variáveis no ambiente Production e Preview:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (somente servidor; nunca usar prefixo NEXT_PUBLIC)
- `INTEGRATION_ENCRYPTION_KEY` (chave aleatória de 32 bytes em hex ou base64)

Gere uma chave com `openssl rand -hex 32`.

Aplique `supabase/migrations/0001_turbo_panda_core.sql` no SQL Editor do Supabase. O usuário administrador precisa ter o registro correspondente em `user_roles` com `role = 'admin'`. O painel administrativo valida a sessão e a função no servidor.

## Autenticação

Login, cadastro e recuperação usam Supabase Auth REST API. A sessão de acesso é guardada em cookie HttpOnly. Se a confirmação de e-mail estiver habilitada no Supabase, o usuário precisa confirmar o endereço antes de entrar.

## Integrações

A central permite cadastrar credenciais para Hetzner, Contabo, OVHcloud, hospedagem, registrador de domínios, n8n, Asaas, Stripe e Twilio. As credenciais são criptografadas com AES-256-GCM no servidor e armazenadas em `provider_integrations`; o painel nunca devolve os segredos ao navegador. O cadastro não significa que a API do fornecedor já foi testada ou que o provisionamento está ativo.

## Limites atuais

As rotas e interfaces de planos, clientes, pedidos, afiliados, faturamento e auditoria estão estruturadas, mas seus CRUDs e métricas ainda precisam ser conectados às tabelas e APIs finais. O suporte permite registrar chamados depois de aplicar a migração. O chat em tempo real, pagamentos e provisionamento automático dependem das integrações e de implementação específica por fornecedor.

## Desenvolvimento

```bash
npm install
npm run dev
npm run build
```

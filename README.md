# Turbo Panda

Plataforma de infraestrutura digital para reunir hospedagem web, VPS, domínios e automações em uma experiência única.

## Stack
- Next.js 14 (App Router) + React + TypeScript
- Tailwind CSS
- Lucide icons

## Desenvolvimento
```bash
npm install
npm run dev
```

## O que já está implementado
- Landing page responsiva em português.
- Identidade visual monocromática premium, com mascote panda construído em CSS.
- Navegação adaptada para desktop e mobile.
- Popover de login, FAQ expansível e seções de serviços e planos.
- Prévia ilustrativa do painel do cliente.
- Componentes e estilos preparados para evolução da plataforma.

## Importante: integrações ainda não ativadas
O login atual é apenas uma interface visual. Ainda precisam ser implementados e configurados: autenticação real, banco de dados, checkout e pagamentos, provisionamento de hospedagem/VPS, registro e gestão de domínios, instâncias n8n e atendimento. Os preços e estados exibidos na prévia são demonstrativos.

As integrações com Hetzner, Contabo, OVH e registradores devem usar APIs oficiais e credenciais armazenadas exclusivamente no servidor. Não colocar chaves secretas no frontend.

## Próximas etapas
1. Configurar projeto e variáveis de ambiente na Vercel.
2. Definir banco de dados e autenticação com controle de acesso.
3. Criar painel do cliente e painel administrativo conectados ao banco.
4. Integrar gateway de pagamento e webhooks idempotentes.
5. Implementar adaptadores de provisionamento por fornecedor, com logs e auditoria.

# Biblioteca de imagens — Turbo Panda

Todas as imagens estáticas da plataforma devem ficar organizadas nesta pasta. Use caminhos absolutos a partir de `public`, por exemplo: `/images/brand/logo.svg`.

## Pastas
- `brand/`: logotipo, símbolo do panda e variações da marca.
- `landing/`: banners, fundos, ilustrações e imagens da página inicial pública.
- `dashboard/`: imagens usadas na área logada do cliente.
- `services/`: imagens e ilustrações de cada serviço/produto.
- `icons/`: ícones auxiliares e imagens pequenas da interface.

O favicon principal continua em `public/favicon.svg` para manter compatibilidade com o Next.js. Uma cópia de referência da marca pode ficar em `brand/`.

Prefira SVG para logos e ícones; WebP/AVIF para imagens e fotografias; PNG apenas quando transparência ou compatibilidade exigir. Use nomes em minúsculas, sem espaços e com hífens.
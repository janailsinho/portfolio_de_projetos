# Portfólio de Projetos — Janailson Cunha

Portfólio moderno e responsivo construído para apresentar projetos e habilidades em **Inteligência Artificial**, **Machine Learning**, **Deep Learning** e **Ciência de Dados**.

## Stack

- **React 18** + **TypeScript**
- **Vite** (build ultrarrápido)
- **Tailwind CSS** (tema escuro e claro com toggle)
- **Framer Motion** (animações e transições fluidas)
- **Lucide React** (ícones vetoriais)
- **GitHub Actions** (deploy automático no GitHub Pages)

## Como rodar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Como publicar no GitHub Pages

1. Faça commit e push para a branch `main`.
2. No GitHub, acesse **Settings → Pages → Source** e selecione **GitHub Actions**.
3. O workflow em `.github/workflows/deploy.yml` fará o build e a publicação automaticamente.

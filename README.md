# React + Vite

## Páginas dos produtos

A página de catálogo está em `/produtos`; cada produto também tem sua página:
`/maeztro`, `/agenda-vitta`, `/ankor-gestao`, `/checklead` e `/zelo`. O menu
Produtos do header abre os links para cada projeto. As páginas de produto
compartilham o layout em `src/pages/ProductDetailPage.jsx`.

Os screenshots desktop/mobile são servidos de `public/assets`:

- MAEZTRO: `MAEZTRO Gestão-desktop.png` e `MAEZTRO Gestão-mobile.png`
- Agenda Vitta — painel: `Agenda Vita - Painel consultorio - desktop.png` e `Agenda Vita - Painel consultorio - mobile.png`
- Agenda Vitta — agendamento pelo site: `Agenda Vita - Tela de agendamento em site - desktop.png` e `Agenda Vita - Tela de agendamento em site - mobile.png`
- ANKOR Gestão: `AnkorGestão - desktop.png` e `AnkorGestão - mobile.png`
- CheckLead: `CheckLeads - Desktop.png` e `CheckLeads - mobile.png`
- Zelo: `Zelo - desktop.png` e `Zelo - mobile.png`

Os banners usados nos heróis das páginas são `banner_maeztro.webp`,
`banner_vitta.webp`, `banner_ankor.webp`, `banner_checklead.webp` e
`banner_zelo.webp`.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

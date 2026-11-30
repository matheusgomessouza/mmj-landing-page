# Screenshots — landing PT-BR/EN × claro/escuro

Capturas reais do build de produção (`npm run build` + `npm run start`) em
Chromium headless, com `deviceScaleFactor: 1` e `fullPage: true`.

| Arquivo | Estado |
| --- | --- |
| `pt-br-light-1440.png` / `pt-br-light-390.png` | PT-BR + tema claro |
| `pt-br-dark-1440.png` / `pt-br-dark-390.png` | PT-BR + tema escuro |
| `en-light-1440.png` / `en-light-390.png` | EN + tema claro |
| `en-dark-1440.png` / `en-dark-390.png` | EN + tema escuro |

Cada captura foi gerada com `localStorage` pré-preenchido
(`mmj.locale`, `mmj.currency`, `mmj.theme.mode`) e validada no navegador:
`document.documentElement.lang`, presença da classe `dark` e zero overflow
horizontal em 1440 px e 390 px.

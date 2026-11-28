# ESG. 1.0 RC2 — notas de lançamento

Base: RC1 com check-dist corrigido. Three.js permanece em 0.180.0; GSAP, Vite e Devicon mantêm as especificações anteriores. Movimento ativado e qualidade alta para novas visitas; escolhas salvas são preservadas.

Veja [RC2-NOTES.md](RC2-NOTES.md) para as melhorias, métricas de referência e pendências.

## Testes desta revisão
- `npm run check`: 9/9 testes passaram.
- Chromium, prévia offline: 320, 390, 768, 900, 1024, 1180, 1181, 1280 e 1440px sem rolagem horizontal, sobreposição do menu ou erros de JavaScript observados; menu recolhível, controles do hardware e configurações verificadas.
- Instalação npm, build real, auditoria, execução Three.js/GSAP/Devicon e Lighthouse da RC2 não executados neste ambiente. A confirmação anterior do build e as notas Lighthouse foram fornecidas pelo proprietário na RC1.
- Não publicar como estável até finalizar o checklist.

# RC2 — Performance engineering

Baseline RC1 informado pelo proprietário (Chrome anônimo, localhost): desktop 100/100/100/100; mobile 82/100/100/100 (Performance, Accessibility, Best Practices, SEO). Pontuações de laboratório, não certificação de segurança.

- Poster WebP com mesma geometria, sem substituir o GLB.
- GPU iniciada após oportunidade de primeira pintura; Hardware Lab só desenha quando próximo/visível; GSAP carregado em idle ou primeira rolagem.
- Medidor de FPS contínuo apenas em qualidade automática ou Motion Lab aberto.
- Navegação recolhível até 1180px; ajustes da grade e títulos.
- Verificador check-dist corrigido incorporado. Dependências e configurações iniciais preservadas.

A nota Lighthouse da RC2 não foi medida. Repetir auditoria em janela anônima e comparar medianas de três execuções, desktop/mobile. Validar WebGL, GSAP, Devicon, build, npm audit, cabeçalhos HTTPS e celulares físicos. Sem URL definitiva, SITE_URL segue pendente. Não foi alterada a configuração manualChunks sem medir a distribuição de produção.

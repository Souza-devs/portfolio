# ESG. v1.0 RC2 — checklist de lançamento

## Verificações locais realizadas nesta versão
- [x] Dependência Three.js 0.180.0 preservada; novas verificações de release.
- [ ] `npm run release:check` com dependências instaladas e build real.
- [ ] GitHub Actions: `npm ci` com lockfile versionado e verificação aprovada.
- [x] Sintaxe JS, IDs únicos, assets essenciais e metadados.
- [x] Oito regressões Node: CPU, links, CSP, terminal e novos padrões de movimento/qualidade.
- [x] Prévia Chromium em desktop e mobile simulados: novos padrões mesmo com movimento reduzido do sistema, ícones sol/lua, idioma dos rótulos, troca de perfil e modo Sistema, gravação de preferências em armazenamento simulado, largura e ausência de erros JS nos testes.
- [ ] Persistência real após recarregar (armazenamento simulado nesta rodada).
- [ ] Instalação reproduzível das dependências e lockfile versionado.
- [ ] `npm audit` e `npm run audit:prod` com acesso ao registro npm.
- [ ] `npm run build` e `npm run preview` com dependências reais.
- [ ] Console sem erros de CSP em produção; conferir cabeçalhos HTTP e HTTPS.
- [ ] Home, Estúdio e hardware em WebGL real, GSAP e ícones Devicon.
- [ ] Lighthouse em desktop e mobile, anotando resultados e corrigindo problemas.
- [ ] Testes em dispositivo físico (inclusive navegador interno do Instagram); teclado, toque e foco.
- [ ] Verificação de preferências de movimento, contraste e navegação com teclado.
- [ ] Confirmar conteúdo dos projetos, datas e certificações, sem documentos pessoais.
- [ ] Definir SITE_URL, revisar sitemap, canonical e imagem de compartilhamento.
- [ ] Publicar repositório e deploy; verificar HTTPS, cabeçalhos, links e desempenho.

Metas propostas Lighthouse: desempenho 90+, acessibilidade 95+, boas práticas 95+, SEO 95+. Não são resultados medidos.

Em novos navegadores, movimento e qualidade iniciam no máximo por decisão do autor. O modo Sistema permite respeitar a configuração de acessibilidade do visitante. Recomenda-se testar a experiência em dispositivos de baixo desempenho e revisar a escolha padrão se necessário.

# ESG. v1.0 RC1 — segurança e publicação

O portfólio é estático; não possui backend, login, execução de shell ou banco de dados. O terminal apenas interpreta uma lista de comandos locais. O e-mail profissional é intencionalmente público; não são publicados currículos, certificados digitalizados nem fotos pessoais de referência.

## Proteções da release
- CSP de produção em `vercel.json` e `vite.config.js` (preview), com scripts de mesma origem, sem `unsafe-eval` ou `unsafe-inline` para scripts. O hash autoriza somente o JSON-LD específico; atualize o hash nos dois arquivos se alterar o JSON-LD.
- Estilos inline são permitidos porque a interface, as animações e os SVGs utilizam estilos dinâmicos. Imagens data/blob são necessárias para o favicon e recursos gráficos. Não use a política da prévia HTML autônoma como política de produção.
- Bloqueio de framing, objetos incorporados, alteração da URL base e envio de formulários; nosniff, política de referência, permissões restritas e HSTS na Vercel.
- Cache longo para assets versionados pelo Vite, HTML revalidado.
- Terminal: texto literal, 160 caracteres, histórico de 80 comandos, até 180 elementos de saída; links HTTPS/mailto. Não inserir dados externos em templates HTML sem sanitização.
- Não armazenar chaves, credenciais ou dados privados em variáveis de frontend (inclusive VITE_*), nem nos arquivos públicos.

## Verificação local obrigatória antes do deploy
```sh
npm install
npm run check
npm audit
npm run audit:prod
npm run build
npm run preview
```
Revise avisos de dependências e não aplique `npm audit fix --force` sem analisar mudanças incompatíveis. Faça commit do `package-lock.json` gerado e use `npm ci` nas próximas instalações. O lockfile ainda não pôde ser gerado no ambiente de preparação (cache npm incompleto).

No preview, confirme Home, Estúdio, Hardware, terminal, jogo, idiomas e temas. No DevTools, verifique erros de CSP no Console e cabeçalhos no Network. Após publicar, repita a verificação HTTP no domínio HTTPS; confira também os cabeçalhos de cache, links e imagens. Use Lighthouse em modo mobile/desktop e teste em dispositivo físico. Não há pontuação Lighthouse ou resultado de auditoria npm comprovado nesta entrega.

## Testes da v0.18 (histórico)
- `npm run check`: verificações estáticas e seis testes Node aprovados.
- Prévia HTML em Chromium, desktop e mobile simulados: entrada HTML maliciosa renderizada literalmente, limite de entrada aplicado, abertura e pausa do jogo, modal de projeto e imagem, idiomas e tema, sem erros JS observados.
- Bloqueios: npm offline sem Devicon no cache; navegação HTTP bloqueada pelo ambiente. Não foram validados o build Vite, a aplicação dos cabeçalhos pelo servidor, WebGL/GSAP de produção, Lighthouse ou vulnerabilidades atuais das dependências. Estes são requisitos de aceite antes do lançamento.

Não se trata de certificação de segurança ou pentest completo.

## Release gate
A rotina `npm run release:check` verifica fonte, dependências (bloqueia nível alto/crítico), build e arquivos de distribuição. O GitHub Actions exige lockfile versionado. Cabeçalhos do preview são derivados do vercel.json, exceto HSTS no servidor local. Isso não substitui a verificação de cabeçalhos HTTP reais nem uma auditoria independente.

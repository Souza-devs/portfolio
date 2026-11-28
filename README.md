# ESG. — Interactive Portfolio

**Eduardo Souza Guimarães · Engenharia de Computação / UFS**

Portfólio interativo de software e hardware, com identidade monocromática, experiências 3D e conteúdo em português e inglês. Versão 1.0 RC2 — candidata a lançamento, ainda não publicada.

## Executar

Requisitos: Node.js 22.12+ (ou 20.19+) e npm. Abra a pasta que contém `package.json`.

```sh
npm install
npm run check
npm run dev
```

Abra o endereço Local exibido pelo Vite. Para testar produção:

```sh
npm run build
npm run preview
```

A prévia HTML autônoma não utiliza Three.js, GSAP ou Devicon via npm; use o servidor Vite para validar a experiência completa.

## Recursos

- Avatar personalizado (GLB), acompanhamento do cursor, piscadas e navegação contextual; alternativa Canvas/atlas quando WebGL não está disponível.
- Developer Room, processador interativo em vista explodida e simulador didático de CPU de 8 bits. A CPU didática não representa necessariamente o projeto Verilog do autor.
- Projetos detalhados, certificações textuais, terminal local e minijogo inspirado em Space Invaders (`play`).
- Temas claro/escuro, PT/EN, navegação responsiva, GSAP/ScrollTrigger e ícones Devicon.
- Motion Lab: novos visitantes iniciam com movimento **Ativado** e qualidade **Alta** (limite DPR 1.75, sombras do Estúdio ativadas). Escolhas anteriores salvas no navegador são preservadas. Para respeitar a preferência de acessibilidade do sistema, selecione **Sistema (automático)**; para desempenho adaptativo selecione **Automática** em qualidade. Os controles são independentes.
- Não há currículo, certificados digitalizados, fotos pessoais de referência, backend, login ou chaves privadas no projeto.

## Arquitetura

| Camada | Arquivos |
|---|---|
| Interface e conteúdo | `index.html`, `src/style.css`, `src/data.js`, `src/main.js` |
| Avatar e movimento | `src/avatar-*.js`, `src/quality.js`, `src/cinematic*.js` |
| Estúdio e hardware | `src/room*.js`, `src/hardware.js`, `src/cpu-architecture.js` |
| Projetos e arcade | `src/final-content.js`, `src/terminal.js`, `src/interactive.js` |
| Build e deploy | `vite.config.js`, `vercel.json`, `tools/` |

## Publicação e validação

1. Execute `npm install`, gere e versione `package-lock.json`; depois use `npm ci` para instalações reproduzíveis.
2. Execute `npm run release:check` (verificação estática, regressões, auditoria npm com bloqueio a partir de gravidade alta, build e inspeção do conteúdo de dist). Revise também avisos de severidade menor e execute `npm run audit:prod`. Depois rode `npm run preview`.
3. Configure `SITE_URL` com a origem HTTPS real no ambiente de build. Sem domínio confirmado não há canonical/sitemap/URL absoluta da capa.
4. Valide a CSP efetiva, gráficos 3D, Lighthouse, navegação e acessibilidade em dispositivos físicos; veja `RELEASE-CHECKLIST.md` e `SECURITY.md`.
5. A rotina `.github/workflows/release-check.yml` repetirá a verificação no GitHub Actions após o envio do repositório e exige `package-lock.json` versionado. Não faz deploy automático. Publique apenas após esses testes. Configuração Vercel: Vite, build `npm run build`, saída `dist`.

Testes históricos RC1: oito regressões Node aprovadas e prévia Chromium em desktop/mobile simulados, com armazenamento simulado. A tentativa de instalar dependências falhou por DNS (EAI_AGAIN). O proprietário confirmou o build da RC1 após a correção do verificador; instalação, lockfile, build e auditoria real precisam ser repetidos para a RC2.

Não aplicar `npm audit fix --force` sem revisar alterações incompatíveis. A documentação não implica que os testes de dependências e GPU já passaram. Histórico antigo em `CHANGELOG-archive.md`.

---

# English

**ESG.** is Eduardo Souza Guimarães’s interactive computer engineering portfolio. It features a custom 3D avatar, a developer workstation, an interactive processor and educational 8-bit CPU simulator, a local terminal and an independent arcade minigame. The interface is bilingual, responsive and supports light/dark themes.

Run `npm install`, `npm run check` and `npm run dev` in the project directory (Node.js 22.12+ or 20.19+). Use `npm run build` followed by `npm run preview` to test the production bundle.

First-time visitors get enabled motion and high graphics quality. Saved choices are respected. Use Motion Lab to enable system-controlled reduced motion, disable animations or choose adaptive graphics quality. No personal certificates or résumé files are distributed.

See `SECURITY.md` and `RELEASE-CHECKLIST.md` for security checks and pre-launch validation. Set the actual HTTPS origin through `SITE_URL` before deployment. This is a release candidate, not a certified or fully audited production release. Run `npm run release:check` before publishing; commit the generated lockfile to enable the CI workflow.


Veja [RC2-NOTES.md](RC2-NOTES.md) para as mudanças e pendências desta revisão.

# ESG. Portfolio — v0.17 / Final Content & Arcade

## Executar
Node.js 22.12+ ou 20.19+; na pasta esg-v17, execute `npm install`, `npm run check`, `npm run dev`. Abra o endereço Local exibido pelo Vite. Para produção: `npm run build` e `npm run preview`.

## Novidades
- Cabelo com seis mechas sobre base contínua; GLB, malha Canvas e atlas WebP atualizados. Modelo procedural, sem rig esquelético.
- Seis painéis de projetos, PT/EN, captura real do Space Invaders fornecida pelo autor. Demais projetos sem imagens reais disponíveis.
- Certificações exclusivamente textuais, sem anexos de currículo ou certificados. Currículo disponível sob solicitação.
- Arcade independente inspirado no projeto, acessível por `play`, `play invaders` ou `invaders` no terminal ou pelo detalhe do projeto. Setas e espaço ou controles de toque. Pausa ao fechar/perder foco.
- Preferências de movimento e qualidade no Motion Lab permanecem.

## Auditoria desta versão
Passaram: `npm run check`, teste da prévia autônoma em Chromium desktop e mobile simulado (painéis, imagem, jogo, pausa/retomada, toque, idioma, largura da página, ausência de erros JS nos testes). Renderizações CPU verificadas de frente, 3/4 e perfil. Ainda pendentes: build com npm, Lighthouse, GPU/Three.js local, auditoria completa de acessibilidade e dispositivos físicos. Definir SITE_URL antes do deploy para gerar canonical, Open Graph e sitemap. A prévia offline não usa Three.js/GSAP. Não publicar documentos pessoais.

## Histórico (referência; instruções antigas não se aplicam)
# ESG. Portfolio — v0.10 / Motion Lab

## Comece aqui (instruções atuais)

### Modo recomendado: Three.js + Vite
Instale Node.js 22.12+ (ou 20.19+), abra no VS Code a pasta que contém `package.json` e execute:

```sh
npm install
npm run dev
```
Abra a URL Local exibida pelo Vite (normalmente `http://localhost:5173`). O motor tenta carregar o GLB via Three.js/GLTFLoader e WebGL 2. Se não for possível, usa WebGL nativo e, em último caso, o atlas de imagens animado. O comando `npm run build` está configurado, mas não foi executado aqui porque não há acesso ao registro npm e as dependências não estão em cache. A migração Three.js foi implementada e passou na verificação de sintaxe; ainda não foi executada/testada com GPU. A modelagem permanece a mesma da v0.3 e não tem rig esquelético. GSAP ainda não foi adicionado.

### Modo sem dependências
Abra o arquivo `ESG-preview-v0.10.html` no Chrome ou Edge (faça download primeiro; visualizadores incorporados podem não executar scripts). A prévia é autônoma e não inclui Three.js. Também é possível usar `python -m http.server 8000` na pasta extraída, mas sem Vite a importação de Three.js não será resolvida e o site usará os motores de segurança.

### Testar a animação
Na página inicial, procure **Testar avatar** abaixo do indicador de motor. Clique em **Testar movimento**. O painel fecha e o avatar gira a cabeça durante aproximadamente quatro segundos. Depois, use o mouse ou toque. Se falhar, reabra o painel, clique **Copiar diagnóstico** e envie o texto. Confira `chrome://gpu`, aceleração gráfica e preferências de movimento reduzido. Não force a desativação das proteções do navegador.

### Mudanças desta versão
- Módulo Three.js com luzes, câmera ortográfica, pivô da cabeça, olhos sólidos separados, piscadas e respiração procedural. Fallback independente caso não possa inicializar. Não é um rig de Blender nem uma modelagem nova.
- Atlas ampliado de 30 para 70 vistas (7 ângulos horizontais, 5 verticais, olhos abertos/fechados), com atualização de até 60 fps e deslocamento interpolado. A mudança de vista ainda é discreta; não é WebGL.
- Movimento de teste explícito, resposta ao toque primário, idle discreto e painel com renderizador ativo, estado de movimento reduzido, posição e informação do navegador. O teste é desativado quando movimento reduzido está habilitado.
- Testes realizados via HTML incorporado em Chromium 1440×900 e 390×844: inicialização da alternativa 2D, teste de movimento (múltiplas vistas observadas), navegação, temas, idiomas, movimento reduzido, diagnóstico e terminal `status`, sem erros JS. WebGL não disponível; npm install offline retornou ENOTCACHED. Não validamos a instalação/build de Vite, GPU real ou celular físico.
- Todos os recursos de v0.9 permanecem: Hardware Lab, CPU didática, Developer Room, terminal, projetos e navegação.

---

## Histórico das versões (instruções antigas abaixo)

# ESG. — Portfólio de Eduardo Souza Guimarães

Versão 0.1: HTML, CSS, JavaScript modular e WebGL nativo. Não depende de npm, CDN ou backend.

## Executar localmente
Abra a pasta `portfolio-esg` no VS Code. No terminal integrado, execute:

```bash
python -m http.server 8000
```

Se necessário, use `python3` (Linux/macOS) ou `py` (Windows) em vez de `python`. Acesse http://localhost:8000. Também pode usar a extensão Live Server. Não abra o HTML diretamente por `file://`, pois os módulos ES precisam de um servidor HTTP.

## Estrutura
- `index.html`: seções e navegação.
- `src/style.css`: layout, paleta, temas e responsividade.
- `src/data.js`: informações, projetos, trajetória e traduções.
- `src/main.js`: renderização de conteúdo, menu, temas, idiomas e animações.
- `src/avatar.js`: avatar 3D procedimental em WebGL; acompanha o cursor e pisca.
- `public/avatar.svg`: alternativa estática caso WebGL não esteja disponível.
- `public/models/`: local reservado para o futuro modelo personalizado GLB.

## Próximas etapas
1. Criar o avatar personalizado a partir de referências fotográficas e exportar GLB, com autoria/licença apropriada.
2. Migrar o módulo de avatar para Three.js + GLTFLoader ao integrar o GLB. O protótipo não usa Three.js porque o npm não estava acessível no ambiente de criação.
3. Acrescentar imagens reais, links e stack específica dos projetos No Distraction, DietIA e processador. As imagens atuais são ícones conceituais, não screenshots.
4. Confirmar datas individuais e funções de cada estágio, nome oficial da liga, monitoria e certificação de inglês. O site evita atribuir funções específicas a instituições sem confirmação.
5. Adicionar currículo em PDF e avançar nas animações de câmera/rolagem (a versão atual usa animações de entrada, não cenas 3D ao longo de todas as seções).
6. Publicar em hospedagem estática após revisão do conteúdo. Não há formulário/backend.

Os projetos com IA são apresentados como propostas em desenvolvimento, e não como funcionalidades comprovadamente lançadas. Os links de repositórios de Space Invaders e Olimpíadas são os mencionados na análise anterior; confirme antes da publicação.

## Verificação desta versão
A prévia HTML autônoma foi testada em Chromium com viewport desktop (1440×900) e móvel (390×844): troca de idioma, tema, seis cards e menu móvel. O navegador de testes bloqueou navegação para localhost e não disponibilizou WebGL; por isso a prévia mostrou o SVG. A renderização 3D e a execução via servidor HTTP ainda precisam ser conferidas em um navegador local.

## Versão 0.2 — marca e avatar
- A marca ESG. pisca no menu, no título e no ícone da aba (a cada 650 ms; pausa com aba oculta e movimento reduzido). Alguns navegadores podem não atualizar o favicon dinamicamente.
- O modelo `public/models/eduardo-prototype.glb` é uma primeira aproximação procedural da arte conceitual, não uma reconstrução fiel nem um modelo com rig. Importável no Blender. O site renderiza as mesmas malhas de `src/avatar-mesh.js` com WebGL nativo, sem dependências externas, incluindo movimentos de cabeça, olhos, piscadas e oscilação suave. A versão estática é `public/avatar.png`, renderizada a partir das malhas.
- `tools/build_avatar.py` recria o GLB e o módulo de geometria (Python com numpy, scipy, trimesh); `tools/render_avatar.py` gera a prévia estática (numpy, numba, Pillow); `tools/build_preview.py` gera HTML autônomo (biblioteca padrão). Não é preciso instalar Python ou essas dependências para visualizar o HTML autônomo; para o projeto modular, use um servidor local.
- Validação: o ambiente de teste bloqueou WebGL e acesso direto a arquivos/servidor. A interface foi testada com conteúdo HTML carregado diretamente; o movimento real do modelo e favicon na guia precisam de teste no navegador local. A cena no computador e o rig facial avançado são etapas futuras.

## Versão 0.3 — rosto minimalista
- Olhos ovais pretos, sem esclera, íris ou brilho separado; sobrancelhas preservadas.
- Boca, nariz e detalhes internos das orelhas removidos; orelhas arredondadas menores.
- O acompanhamento do cursor pelos olhos foi reduzido para combinar com o rosto minimalista; cabeça, piscadas, respiração e marca animada mantidas.
- Modelo com 35 malhas e 55.104 triângulos, exportado novamente em GLB e em geometria WebGL. A imagem estática foi renderizada a partir da mesma geometria.
- Validação desta versão: exportação, leitura da geometria e sintaxe dos módulos; animação em navegador com WebGL ainda requer teste local. A versão autônoma inclui a geometria e a imagem de segurança.

## Versão 0.4 — navegação e luz interativa

- Dock lateral fixo em desktop com sete âncoras, GitHub, LinkedIn e e-mail; barra inferior responsiva em telas até 900px, com menu Mais para todas as seções e contatos.
- Indicador da seção atual e progresso de rolagem; navegação por teclado e diálogo nativo.
- 16 tecnologias agrupadas; ícones SVG locais simplificados e monogramas, sem CDN. Ao passar o mouse, focar ou tocar, os círculos recebem brilho e cor. O toque alterna a seleção visual (não representa uma ação externa).
- Brilhos nos links de contato, controles, cards e botões; respeita preferência de movimento reduzido.
- Mantidos o avatar GLB da versão 0.3, tema, tradução e marca animada.
- Teste automatizado em Chromium com HTML incorporado: desktop 1440×900 e mobile simulado 390×844, navegação, toque, menu, idioma, tema, sem erros JS e sem overflow horizontal. A política do navegador bloqueou acesso a arquivo local e WebGL, portanto o avatar animado e execução em navegador real permanecem a validar.

A prévia autônoma pode ser recriada com `python tools/build_preview.py preview.html`. Para editar, execute `python -m http.server 8000` dentro da pasta do projeto e acesse `http://localhost:8000`.

## Versão 0.6 — Avatar Navigation System
- Uma instância persistente do avatar muda de posição, tamanho e enquadramento entre as oito seções. Em desktop, os pontos de ancoragem alternam entre os lados. Ao sair da área de destaque, o avatar se reduz a um círculo no canto inferior, acima do dock móvel; não intercepta cliques.
- `src/avatar-journey.js` calcula a seção ativa, posições de destino e parâmetros de pose. A transição é interpolada e pode ser interrompida por nova navegação; não trava a rolagem.
- `src/avatar.js` usa a geometria 3D existente e recebe estado contextual, seguimento do ponteiro, zoom, piscada, respiração e microelevação das sobrancelhas. O modelo continua sendo o GLB procedural v0.3, sem rig completo de corpo.
- `src/avatar-fallback.js` oferece alternativa animada sem WebGL: 30 vistas de yaw/pitch e piscadas pré-renderizadas da geometria (`public/avatar-views.webp`). Não é renderização 3D em tempo real; a resolução angular é discreta. O atlas pode ser recriado com `python tools/render_avatar_views.py` (numpy, numba, Pillow).
- Ícones de tecnologia saltam 5 px e ampliam 11% com brilho; navegação, redes e controles recebem microinterações por hover, foco e toque, com transições de 180 ms. Movimento reduzido desativa efeitos de movimento e piscadas. A aba oculta pausa os loops.
- Mantidos os recursos da v0.5: Hardware Lab com rotação, vista explodida e seleção de camadas; galeria horizontal; PT/EN e temas claro/escuro. O processador é um modelo conceitual, não o circuito Verilog real.
- Testes automatizados em Chromium com HTML incorporado (1440×900 e 390×844): oito estados de navegação, salto e toque nos ícones, troca de idioma e tema, sem erros JavaScript ou overflow horizontal; alternativa animada confirmou alteração de vista pelo ponteiro, piscada, mini-avatar e movimento reduzido. WebGL permaneceu indisponível no ambiente de teste. Performance física/GPU, transições do avatar WebGL e favicon na aba real ainda precisam de validação local. Cena programando e rig corporal continuam pendentes.

## Versão 0.7 — Developer Room
- Execute `python -m http.server 8000` dentro da pasta extraída, e acesse `http://localhost:8000`. A prévia HTML autônoma também pode ser aberta diretamente no Chrome/Edge.
- O rodapé da página inicial indica o motor efetivamente em uso: `AVATAR / WEBGL 3D`, `AVATAR / ANIMAÇÃO 2D` (atlas pré-renderizado) ou `AVATAR / IMAGEM`. Para verificar a GPU no Chrome, consulte `chrome://gpu` e `chrome://settings/system`.
- Estúdio: nova seção e entrada de navegação (nove seções). Reutiliza uma versão simplificada da geometria GLB do avatar (3.816 triângulos), acrescentando corpo sentado, braços, mãos, cadeira, teclado, mouse, gabinete e monitor. A geometria é projetada em perspectiva no Canvas 2D, com iluminação por face e ordenação em profundidade, sem depender de WebGL. A animação é procedural; não há rig esquelético profissional nem simulação real do código da tela.
- Arraste horizontalmente no celular ou arraste em desktop para girar a câmera; as setas funcionam com o Canvas focado. O gesto vertical em mobile continua permitindo a rolagem da página. Pausa/retomada, restauração e link para Hardware Lab com breve zoom de 240 ms. O monitor tem representação gráfica de código, não um editor executável. Não é uma transição contínua dentro do gabinete.
- O guia é ocultado enquanto a cena do estúdio está visível, evitando dois avatares concorrentes. Fora da cena, retoma seu comportamento anterior. Os loops são suspensos fora da área visível/aba oculta, e o movimento reduzido desativa o ciclo automático. Preservados os ícones com salto e glow, os temas e o seletor de idioma.
- `tools/build_room_mesh.py` recria a malha leve usando numpy e trimesh; não é preciso instalar essas dependências para visualizar o projeto já construído. `python tools/build_preview.py preview.html` gera a versão autônoma.
- Testado em Chromium via prévia incorporada nas resoluções 1440×900 e 390×844: animação, seleção do estúdio, câmera por teclado, pausa, restauração, tema, idioma, transição para hardware, ausência de erros JavaScript e overflow horizontal. Não medido FPS em dispositivos físicos; o avatar WebGL principal continua pendente de validação local. A cena é um protótipo low-poly com iluminação simplificada, não uma renderização final de estúdio.

## Versão 0.8 — Interactive Terminal
- O terminal abre pelo botão `>_` no cabeçalho, pelo botão no Developer Room ou pelo menu Mais no celular. É um diálogo nativo com foco restaurado ao fechar, rolagem interna e comandos rápidos por toque.
- Comandos: `help`, `whoami`, `about`, `skills`, `projects`, `project 1` a `project 6`, `journey`, `interests`, `contact`, `ls`, `cd <seção>`, `studio`, `hardware`, `theme [light|dark]`, `lang [pt|en]`, `status`, `clear`, `exit`, `sudo hire-me`. Setas ↑/↓ recuperam o histórico da sessão; Tab completa prefixos de comandos e destinos. Os comandos usam os mesmos dados do portfólio, não uma cópia separada.
- O interpretador é local, limitado a comandos predefinidos: não usa eval, shell de sistema, chamadas de rede ou HTML fornecido pelo visitante. Os links externos conhecidos abrem somente quando clicados.
- Tema e idioma são sincronizados com os controles existentes. A saída já impressa permanece no idioma em que foi gerada. O verde discreto fica restrito ao destaque do terminal, preservando a paleta monocromática.
- Corrigido o elemento de identificação do motor do avatar (`avatar-renderer`) para garantir que o inicializador não interrompa o JavaScript.
- Validação automatizada em Chromium, HTML incorporado, 1440×900 e 390×844: abertura/fechamento, comandos, detalhes de projetos, histórico, autocompletar, tema, idioma, Easter egg, navegação para Hardware Lab, entrada de texto semelhante a HTML sem execução, ausência de erros JavaScript e overflow horizontal. A animação WebGL principal e o teclado virtual em dispositivos físicos continuam a validar. Não foram modificadas as malhas 3D nesta versão.

## V0.9 — CPU Architecture Lab
Abaixo do processador físico no Hardware Lab, execute três programas didáticos (aritmética, memória e lógica) com quatro microetapas por instrução, visualização de registradores, memória, PC, flags e resultado temporário. A arquitetura é genérica de 8 bits e não simula o projeto Verilog de Eduardo. O diagrama é esquemático, não um datapath elétrico completo. A execução automática pausa quando a aba fica oculta. O código está em `src/cpu-architecture.js`.

Correção: restaurado o elemento `#avatar-renderer` que faltava no HTML e interrompia a inicialização de parte do JavaScript. A animação 3D ainda não foi validada com GPU: o ambiente de teste não disponibiliza contexto WebGL, inclusive com tentativa de renderização por software. Para testar localmente, extraia o ZIP, abra a pasta que contém `index.html`, execute `python -m http.server 8000` (ou `py -m http.server 8000` no Windows) e acesse `http://localhost:8000`. Confira o indicador no início e, caso não funcione, abra o console (F12) e verifique `chrome://gpu`. A prévia HTML autônoma também é gerada por `python tools/build_preview.py`.

## v0.10.1 — correção de movimento
Controle explícito do movimento do avatar (sistema, ativado ou desativado), contador de quadros efetivamente renderizados e ângulos aplicados. Botão Testar avatar agora na primeira dobra. Em modo automático respeita a preferência do sistema; Ativado é uma escolha explícita apenas para o avatar. Three.js não depende mais do IntersectionObserver para iniciar o ciclo. Execute npm install e npm run dev. Teste o modo Ativado e copie o diagnóstico se persistir.


## v0.10.2 — Movimento unificado
O Motion Lab controla avatar, Developer Room, rotação do Hardware Lab, marca, navegação e efeitos CSS. O modo Sistema (automático) respeita a acessibilidade do SO; Ativado é uma escolha explícita e persistida por origem (mesma chave da v0.10.1). Desativado reduz movimentos; os controles de pausa da cena continuam independentes. Para testar, abra Testar avatar, escolha Ativado, feche o painel e acesse Estúdio. O relógio da cena (`data-clock`) deve avançar.

## v0.11 — Estúdio Three.js
- O estúdio usa Three.js e o GLB original, com iluminação direcional, sombras, materiais compartilhados, monitor CanvasTexture, teclas luminosas e braços articulados proceduralmente. Mantém o Canvas anterior como alternativa. O motor é carregado sob demanda próximo à seção, com controle único de movimento do Motion Lab.
- A página inicial usa uma paleta sRGB mais escura no cabelo e moletom, mantendo o rosto minimalista e os olhos pretos. A geometria GLB não mudou: não houve escultura no Blender nem rig esquelético nesta versão.
- No rodapé da cena, THREE.JS / LIVE 3D indica o novo motor, CANVAS / 3D indica a alternativa. O diagnóstico também informa STUDIO ENGINE e STUDIO CLOCK.
- Execute npm install e npm run dev; a prévia HTML autônoma usa apenas as alternativas offline. O módulo GPU foi verificado sintaticamente, mas a instalação npm e a renderização Three.js não puderam ser testadas neste ambiente (DNS indisponível). Teste localmente com movimento Ativado e arraste a cena.

## v0.12 — Hair Fix & Scene Continuity
- Novo cabelo procedural: base contínua fechada com cobertura de topo, têmporas e nuca, quatro mechas largas e mais lisas, material preto fosco. A malha da base é fechada (watertight) e tem orientação consistente. O GLB atualizado, a geometria WebGL, a malha do estúdio Canvas, PNG e atlas de 70 vistas foram regenerados. Mantidos olhos pretos, sobrancelhas, ausência de boca/nariz e moletom ESG.
- Estúdio Three.js: iluminação mais equilibrada, intensidade de digitação reduzida e movimento suave dos braços. Ao clicar em Explorar o processador, a câmera converge para o gabinete por 380 ms, depois navega para o Hardware Lab, com breve entrada animada. Não é uma viagem 3D contínua dentro do gabinete. A transição respeita a opção de movimento unificado e pode ser cancelada pela navegação.
- Testes: sintaxe de todos os módulos JS, leitura do GLB, base do cabelo fechada, execução da prévia offline em Chromium desktop e mobile simulado com movimento reduzido do sistema e preferência local Ativado; avanço do relógio do estúdio, rotação por teclado, navegação para Hardware Lab, sem erros JS ou overflow horizontal. O Three.js não foi executado neste ambiente. Verifique a lateral do cabelo e a nova iluminação no navegador local. Não houve escultura manual no Blender, nem GSAP nesta versão.
- Execute `npm install` e `npm run dev` na pasta extraída; selecione Ativado no Motion Lab. Confirme THREE.JS / LIVE 3D no Estúdio. A prévia autônoma utiliza motores alternativos.

## v0.13 — Cinematic Scroll
- GSAP + ScrollTrigger (npm) com progresso vinculado à rolagem, sem pin/scroll-jacking. O modo nativo utiliza requestAnimationFrame se GSAP estiver indisponível ou na prévia offline.
- Títulos entram com deslocamento de até 16px e opacidade mínima de 74%; conteúdo não fica oculto. O indicador linear acompanha o progresso em cada seção.
- Poses do avatar interpoladas no entorno da troca de seção, sem mover os controles interativos. A geometria e o cabelo v0.12 permanecem.
- Entrada ESG. breve (620ms + saída de 220ms), somente na primeira visita da sessão, sem bloquear cliques; não aparece em links diretos nem em movimento reduzido.
- Motion Lab controla os dois motores e informa SCROLL ENGINE: gsap/native/reduced. `npm install` e `npm run dev` para testar com GSAP. A prévia HTML usa o motor nativo.

## v0.14 — Visual Polish
- Hierarquia tipográfica, cartões de tecnologias e espaçamento adaptativo; cabeçalho com desfoque em desktop.
- Luz radial localizada sobre o card completo, seta magnética limitada a 5 px e halo discreto junto ao cursor nativo. Sem ocultar o cursor ou capturar cliques. Respeita o Motion Lab.
- SVGs do Devicon 2.16.0 (MIT, https://github.com/devicons/devicon) integrados via Vite; carregam localmente após `npm install`. Ícones genéricos para Verilog, VHDL, Assembly e bancos de dados são intencionais. A prévia offline conserva os desenhos locais; não depende de CDN. As marcas pertencem aos seus titulares.
- Three.js, GSAP, CPU, terminal e modelos 3D preservados da v0.13. Não exige novas configurações de acessibilidade.
- Execute `npm install` e `npm run dev` na raiz. O ambiente de criação não teve acesso ao registro npm; a integração Devicon/GSAP/Three.js requer validação local. A prévia offline é gerada com `python tools/build_preview.py`.

## v0.15 — Hair & Adaptive Quality
- Hair sculpted as a single closed mesh with asymmetrical fringe and shallow swept ridges. GLB, native mesh, Canvas studio mesh and offline atlas rebuilt together.
- Motion Lab now has a separate graphics quality selector: Auto, Economy, Balanced, High. Preference persists on the same origin. DPR caps: 1, 1.35, 1.75. Economy disables Three.js studio shadows. Auto samples visible-tab browser frame cadence in 2.2 s windows, decreases after two slow windows and increases after four good windows (up to initial device tier). FPS is an estimate of browser cadence, not a GPU benchmark. Reduced motion still respected.
- Offline preview is dependency-free; Three.js/GSAP/Devicon require npm install. No physical-device performance or Lighthouse benchmark claimed.

## v0.17 — Release Candidate / SEO e carregamento

- Modelo e cabelo da v0.15 preservados. Mantidos o controle unificado de movimento, os perfis gráficos, o Estúdio, o Hardware Lab, a CPU didática e o terminal.
- O módulo alternativo WebGL e sua malha são solicitados apenas após falha do Three.js. O atlas WebP é solicitado apenas se os motores 3D falharem ou o contexto for perdido. O módulo Canvas do Estúdio e sua geometria são solicitados quando a seção está a até 600 px da área visível. A prévia offline continua autocontida e, por isso, incorpora todos os recursos (não é o build otimizado).
- HTML inicial contém os seis projetos, tecnologias, trajetória e interesses, sem depender de JavaScript. Metadados em português, Open Graph, Twitter Card e JSON-LD Person com os dados fornecidos. Título estável para busca; o ponto da marca e o favicon ainda piscam quando movimento está permitido. Foco de teclado visível e nome acessível do Motion Lab.
- `public/social-card.jpg`: capa original de 1200×630 com o avatar existente. `SITE_URL` configura canonical, og:url, og:image, twitter:image e sitemap.xml no build. O build também emite robots.txt e social-card.jpg. Nenhum domínio foi inventado. Sem SITE_URL, não são emitidos canonical, URL absoluta da capa ou sitemap.

### Executar e verificar localmente

```sh
npm install
npm run check
npm run dev
```

Para testar a distribuição final:

```sh
npm run build
npm run preview
```

`npm run check` verifica sintaxe JS, IDs HTML duplicados, metadados e arquivos essenciais. Não substitui testes funcionais ou de acessibilidade completos.

### Publicar na Vercel

1. Crie um repositório no GitHub e envie os arquivos desta pasta (não envie node_modules, dist ou .env.local). Configure a importação do repositório na Vercel com framework Vite. O arquivo vercel.json define build e saída dist.
2. Quando tiver a origem HTTPS pública definitiva, configure a variável de ambiente SITE_URL no projeto Vercel (sem caminhos, parâmetros ou fragmentos), depois faça novo deploy. Para build local, copie .env.example para .env.local e preencha a variável com a origem real.
3. Confira o HTML publicado, /robots.txt, /sitemap.xml e /social-card.jpg. Teste a abertura do link em redes sociais. A publicação não foi feita automaticamente.
4. Rode Lighthouse no Chrome DevTools em uma aba de teste da distribuição, em desktop e mobile. Teste o Motion Lab com movimento ativado e automático, confira Three.js/GSAP, navegue até Estúdio, execute uma instrução na CPU e abra o terminal. Não há pontuação Lighthouse medida nesta entrega.

### Limites e itens pendentes antes do lançamento

- Prévia HTML validada em Chromium desktop e mobile simulado: qualidade gráfica, movimento, relógio do Estúdio e ausência de overflow/erros JS nos testes executados. A instalação npm offline falhou por cache indisponível e a execução HTTP do código modular neste ambiente foi bloqueada. Assim, o build Vite e o comportamento dos imports sob demanda em produção precisam ser validados localmente.
- Falta o currículo real para disponibilizar download; não foi criado um currículo fictício. Faltam links, screenshots reais, status e detalhes adicionais de projetos e nomes oficiais das certificações. O simulador de CPU permanece didático e não representa o processador Verilog real.
- O modo automático respeita o sistema operacional; você pode manter Ativado no Motion Lab. Não altere essa configuração global de acessibilidade sem necessidade.

## v0.18 — Release Candidate / segurança e estabilidade

Consulte `SECURITY.md` para detalhes da CSP, limites do terminal, privacidade, testes realizados e checklist de publicação. Esta versão preserva a modelagem e as funcionalidades da v0.17. `npm run check` agora inclui seis testes de regressão com Node. `npm run audit:prod` executa uma auditoria das dependências de produção; requer rede e dependências instaladas. O jogo só atualiza o HUD quando pontuação, vidas ou fase mudam, os canvases evitam realocar buffers de tamanho igual, o fallback do avatar evita escritas DOM redundantes e a execução automática da CPU pausa quando o simulador sai da área visível.

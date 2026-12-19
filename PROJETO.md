# 🏆 FUTMESA OLÍMPICO 3D — DOCUMENTAÇÃO DO PROJETO
> **Projeto do Lucas** · Desenvolvido com ❤️ usando HTML5 + Three.js
> Última atualização: 09/12/2026

---

## 📁 Arquivos do Projeto

| Arquivo | Descrição |
|---|---|
| `index.html` | Interface, estilos CSS, overlays (Pause, Multiplayer, Lobby) e HUD |
| `game.js` | Motor do jogo completo (física, 3D, IA, áudio, mobile, sincronização online) |
| `multiplayer.js` | Gerenciador de Multiplayer Online (`MultiplayerManager`: WebRTC/PeerJS + MQTT WSS) |
| `manifest.webmanifest` | Manifesto PWA para instalação como App no celular |
| `sw.js` | Service Worker para cache offline e carregamento rápido |
| `icon-192.png` / `icon-512.png` | Ícones do aplicativo PWA |
| `JOGAR.bat` | Duplo-clique para abrir o jogo no navegador |
| `mikasa_ref.jpg` | Imagem de referência da bola Mikasa FT-5 |
| `README.md` | Notas rápidas |
| `PROJETO.md` | **Este arquivo** — documentação completa |

---

## 🎮 Como Jogar

1. Dê **duplo-clique** no `JOGAR.bat` → o navegador abre automaticamente  
2. Clique **"ENTRAR NA QUADRA"**  
3. Escolha a dificuldade:
   - **AMADOR** → computador mais lento, erra mais, bom para aprender
   - **AVANÇADO** → computador rápido e preciso, desafio de verdade
4. O mouse é **capturado** (Pointer Lock). Pressione `ESC` para soltar.

### ⌨️ Controles
| Tecla | Ação |
|---|---|
| `W` / `↑` | Mover para frente |
| `S` / `↓` | Mover para trás |
| `A` / `←` | Mover para a esquerda |
| `D` / `→` | Mover para a direita |
| `Scroll do Mouse` | Aproximar / afastar câmera (Zoom) |
| `Mouse` (arrastar) | Girar câmera (olhar ao redor) |
| `F` | **Sacar** (servir a bola) |
| `Z` | **Ajeitar a bola** (cushion/controle — tem buffer de 750ms) |
| `X` | **Chutar a bola** (ataque ofensivo) |
| `P` / `⏸` | **Pausar** a partida (Continuar ou Voltar ao Menu) |

### 📱 Controles no Celular (Modo Horizontal)
- **Joystick virtual** (canto inferior esquerdo) para movimentação 360°
- **Botões touch** (canto inferior direito): `Saque`, `Ajeitar` e `Chutar`
- **Arrastar na tela** para girar a câmera e **pinça** para aproximar/afastar (Zoom)
- **Botão `⏸`** no canto superior direito para pausar

### 🌐 Multiplayer Online (PC e Celular)
1. No menu principal, clique em **"🌐 JOGAR ONLINE"**
2. Escolha seu nome e **Crie uma Sala** (Pública ou Privada, Ginásio ou Praia) ou **Entre** usando o código de 6 dígitos ou pela lista de **Salas Públicas**
3. No **Lobby de Espera**, os jogadores clicam em **"ESTOU PRONTO"** e o anfitrião inicia a partida
4. Durante o jogo, o **ping (ms)** é exibido no HUD e há reconexão automática em caso de queda temporária

---

## 🏓 Regras do Jogo (Futmesa Oficial)

- A mesa é **curvada nas extremidades** (arco parabólico), como na Teqball oficial.
- A bola deve **bater no lado adversário** para valer ponto.
- **Sem toque no próprio lado** (ponto adversário imediato).
- **Máximo de 80 toques** por partida (contador no placar).
- Vence quem fizer **11 pontos** com vantagem mínima de 2.
- **Juiz árbitro NPC** ao lado da mesa: apita e aponta o braço para o lado vencedor do ponto.

---

## 🏟️ Cenário e Estética

### Mesa
| Dimensão | Valor |
|---|---|
| Comprimento | **5,18 m** (mais 20% sobre 4,32m — total de +44% vs v1) |
| Largura | **2,74 m** (mais 20% sobre 2,28m) |
| Altura no centro | 0,82 m |
| Curvatura (drop) | 0,20 m |
| Altura da rede | 0,18 m |

Superfície: azul royal com gradiente escuro, bordas de jogo em ciano luminoso, rede translúcida com postes dourados.

### Bola — Mikasa FT-5 Goalmaster
Textura procedural gerada via Canvas 2D fiel à bola real:
- Base de couro **branco nobre** com granulação acetinada
- **5 triângulos pretos** distribuídos esfericamente
- Silhueta dourada do **Goalmaster** (jogador chutando) em um dos triângulos
- Logo **MIKASA JAPAN** e texto "FT-5 · Footvolley ball" no painel central
- Curvatura e costura esféricas com lineWidth

### Arquibancadas 360°
4 setores ao redor completo da quadra, cada um com:
- **4 degraus** de concreto escuro com corrimãos cromados
- **Cadeiras tipo concha** azuis com encosto
- **Torcedores 3D** com camisas do EA SPORTS FC / FIFA inspiradas nas fotos enviadas:
  - 🤍 Camisa branca **Real Madrid** (Emirates FLY BETTER + listras douradas)
  - 🏴󠁧󠁢󠁥󠁮󠁧󠁿 Camisa branca/azul **Tottenham** (AIA vermelho + mangas navy)
  - 🍷 **Polo vinho/bordeaux** (torcedor de bigode da Foto 1)
  - 🩶 **Henley cinza mescla** (torcedor sorridente da Foto 1)
  - 🔷 **Polo xadrez azul geométrica** (torcedor loiro da Foto 1)
  - 🔴 **Polo vermelha** (torcedor de boné da Foto 2)
  - 🇧🇷 **Amarelinha do Brasil** (canarinho clássica com calção azul)
- **4 poses de torcedor**:
  - Punho erguido bem alto (ícone da Foto 1 — braço vertical ao céu)
  - Cachecol "REAL MADRID CF" esticado com as duas mãos
  - Gritando/vibrando com os braços abertos (Foto 2 — torcedora do Tottenham)
  - Bandeira no mastro tremulando
- **Cabelos individualizados**: loiro, castanho, preto, ruivo, ponytail feminino (moça do Real Madrid), careca
- **Painéis de LED Ribbon** em cada setor (estilo EA SPORTS FC broadcast)
- **Faixas suspensas no alto**: "¡POR SIEMPRE REAL MADRID!", "AUDERE EST FACERE", etc.
- **Quadros históricos P&B** nas paredes do ginásio (estilo lounge da Foto 1)

### HUD (tela do jogo)
- **Canto superior esquerdo**: Selo broadcast `EA SPORTS` + badge verde `AO VIVO` + local "RIO DE JANEIRO, BRASIL"
- **Centro superior**: Placar com nome do jogador (azul) vs Computador (vermelho), contador de toques `X / 80`
- **Canto superior direito**: Badge `LIVE` piscando em vermelho + indicador de dificuldade
- Sem popups centrais durante a partida (removidos conforme pedido)

---

## 🤖 Inteligência Artificial (Computador)

### Modo Amador
- Velocidade de movimento: **2.9 m/s** (lento, dá tempo de reagir)
- **28% de chance** de errar o golpe de propósito (bola cai fora ou na rede)
- Tempo de voo mais longo (0,95–1,10 s) → arco alto, bola mais previsível

### Modo Avançado
- Velocidade: **4.4 m/s** (rápido, se posiciona bem)
- **18 % de chance** de errar o golpe (bola cai fora ou na rede)
- Tempo de voo mais rápido (0,75–0,85 s) → chute mais rasteiro e preciso
- Espalhamento: 75% da largura da mesa

### Comportamento
- CPU rastreia a posição X da bola e se posiciona no lado certo
- Mantém distância da mesa (não atravessa)
- Decide entre "ajeitar" (tiro para cima, controle) ou "chutar" (lance para o lado do jogador)

---

## ⚙️ Arquitetura Técnica

### Stack
- **Three.js r128** via CDN (WebGL 3D)
- **Web Audio API** (sons sintetizados, zero dependências externas)
- **Canvas 2D** para todas as texturas (procedural, sem imagens externas)
- Funciona **100% offline** com `file://` — sem servidor necessário

### Módulos principais em `game.js`

```
SoundManager          → Áudio sintetizado (Web Audio API)
  playKick()          → Som de chute
  playControl()       → Som de controle [Z]
  playTableBounce()   → Biquinho na mesa
  playWhistle()       → Apito do árbitro
  playPointCheer()    → Melodia de ponto (arpejo)

FutmesaGame           → Classe principal do jogo
  initThree()         → Renderer, câmera, iluminação
  buildOlympicGym()   → Chão de madeira, tapete, paredes, quadros (`gymGroup`)
  buildFC26Grandstands() → Arquibancadas 360° com torcedores estilo EA FC (`gymGroup`)
  buildBeachArena()   → Praia de Copacabana: areia, fitas, mar com ondas, calçadão, coqueiros, guarda-sóis e pedestres caminhando (`beachGroup`)
  buildBeachKiosk()   → Quiosque de praia no fundo da arena: telhado de piaçava com franja, pilares, balcão, poltronas laranja, vasos e placa "31"
  updateBeach()       → Animação das ondas e caminhada suave dos pedestres na praia
  setArena()          → Alterna visibilidade, céu, neblina e iluminação entre Ginásio e Praia
  buildUltraVisibleTable() → Mesa curvada oficial + rede + postes dourados
  buildRefereeNPC()   → Árbitro 3D exclusivo do Ginásio Olímpico (`gymGroup`) com animação de braço apontando
  buildBall()         → Bola Mikasa FT-5 Goalmaster com textura procedural
  buildCharacters()   → Lucas (camiseta/shorts pretos, descalço, tatuagens, relógio) e Player 2 (agasalho preto 3 listras)
  animateCharacterLimbs() → Animações articuladas de corrida, controle [Z] e chute [X]
  setupEvents()       → Teclado, mouse, scroll, pointer lock, botões
  setupMobileControls() → Joystick virtual, botões touch (Saque/Ajeitar/Chutar), arrastar câmera e zoom por pinça
  updatePhysics(dt)   → Física da bola, colisões mesa/rede/chão, scoring
  updatePlayer(dt)    → Movimento, câmera 3ª pessoa, zoom
  updateCPU(dt)       → IA (amador/avançado)
  updateCrowd(dt)     → Animação de pulos e gestos da torcida
  tryExecuteControl() → Lógica do [Z] com buffer de 750ms e alcance de 3,4m
  launchBallToTarget()→ Projétil parabólico com física
  scorePoint()        → Pontua, chama árbitro, mostra banner
  pauseGame()         → Pausa física/IA, libera pointer lock e exibe menu de pausa
  resumeGame()        → Retoma a partida e restaura controles (PC ou touch)
  returnToMenu()      → Zera a partida e retorna à tela inicial
  beginOnlineMatch()  → Inicia partida 1v1 online (Host z > 0, Guest z < 0 com câmera invertida)
  updateOnlineFrame() → Envia/aplica estado sincronizado com interpolação (lerp + dead-reckoning)
  onNetworkMessage()  → Trata pacotes WebRTC de estado, ações do Guest, placar e reconexão
  executeGuestAction()→ Executa Saque/Ajeitar/Chutar do Guest no Host autoritativo
  initAccountSystem() → Carrega/cria conta local por nick (`localStorage`) e restaura partida salva
  saveProgress()      → Salva automaticamente estatísticas, preferências e estado da partida solo
  resumeSavedMatch()  → Retoma a partida salva exatamente de onde o jogador parou
  animate()           → Loop principal requestAnimationFrame
```

### Módulo `multiplayer.js`

```
MultiplayerManager    → Conexão P2P (PeerJS + STUN) e descoberta pública (MQTT over WSS)
  createRoom()        → Cria sala pública ou privada com código de convite de 6 caracteres
  joinRoom()          → Conecta a uma sala pelo código ou lista pública
  connectDiscovery()  → Conecta ao broker MQTT WSS (EMQX / HiveMQ fallback) para salas públicas
  toggleReady()       → Alterna estado "Pronto" no lobby
  hostStartMatch()    → Inicia a partida quando anfitrião e convidado estão conectados
  startPingLoop()     → Mede latência (RTT/ping) em tempo real durante lobby e partida
  attemptReconnect()  → Reconexão automática em quedas de sinalização ou DataChannel
```

### Física da Bola
- Gravidade: **12.0 m/s²**
- Elasticidade na mesa: **0.83** (83% da velocidade conservada no rebote)
- Colisão com rede: `ballVel.z *= -0.3` (rebate com 30% de força)
- Colisão com tampa da mesa: produto escalar com normal curvada
- Raio da bola: **0.11 m**

### Câmera
- Terceira pessoa suave (lerp `0.18` por frame)
- Distância: **1.2 a 4.8** (controlada pelo scroll)
- Pitch: `-0.35` a `0.65` rad
- Yaw: livre 360° pelo mouse
- Olha em direção à mesa (5 m à frente do personagem)

### Colisão Personagem ↔ Mesa
Limites calculados automaticamente a partir do `CONFIG`:
```js
tableLimitZ = CONFIG.tableLength / 2 + 0.4   // barreira frontal da mesa
tableLimitX = CONFIG.tableWidth / 2 + 0.4    // barreira lateral da mesa
```
O personagem não consegue entrar dentro ou atravessar a mesa.

---

## 📋 Histórico de Versões / Changelog

| Versão | Data | O que mudou |
|---|---|---|
| 1.0 | Nov 2026 | Primeira versão — mesa básica, bola, físca simples |
| 2.0 | Nov 2026 | Câmera 3ª pessoa, controles WASD, modos de jogo |
| 3.0 | Nov 2026 | Árbitro NPC com animação de braço, placar funcional |
| 4.0 | Nov 2026 | Arquibancadas dos dois lados (lado a lado) |
| 5.0 | Nov 2026 | Arquibancadas 360° ao redor de toda a quadra |
| 5.1 | Nov 2026 | Arquibancadas viradas corretamente para a quadra (bug corrigido) |
| 5.2 | Nov 2026 | Limite de toques definido como 80; remoção dos popups centrais |
| 6.0 | Nov 2026 | Torcedores 3D detalhados (camisas, cabelos, acessórios) estilo EA FC 26 |
| 6.1 | Nov 2026 | Tela de dificuldade: Amador / Avançado |
| 7.0 | Nov 2026 | Bola Mikasa FT-5 Goalmaster (textura procedural fiel à foto) |
| 7.1 | Nov 2026 | Mesa aumentada em 20% (3,6m→4,32m / 1,9m→2,28m) |
| 7.2 | Nov 2026 | Torcedores com camisas reais do EA FC (Real Madrid, Tottenham, Brasil); faixas suspensas; quadros históricos nas paredes; poses individualizadas (punho no ar, cachecol, gritando) |
| 8.0 | Nov 2026 | Mesa +20% novamente (4,32m→5,18m / 2,28m→2,74m); alcance do [Z] e [X] reduzido para 1.4m/1.6m (só pega bola quando está perto E no lado certo); CPU corrigido para nunca espelhar o jogador e só agir quando a bola está no seu lado (z < 0) |
| 9.0 | Dez 2026 | Novos personagens 3D fiéis às fotos: **Lucas** (pele bronzeada, degradê, barba/bigode, camiseta e shorts pretos, descalço, relógio esportivo no pulso esquerdo e tatuagens no antebraço direito e perna esquerda) e **Player 2** (agasalho preto estilo Adidas com 3 listras brancas, high-top fade e tênis preto/azul); animações articuladas de braços/pernas e pose de domínio no `[Z]` |
| 10.0 | Dez 2026 | Nova arena **Praia de Copacabana** (selecionável após a dificuldade): dia ensolarado no Rio, areia dourada com fitas azuis da quadra, mar azul-turquesa com ondas animadas, calçadão português de Copacabana, coqueiros, guarda-sóis e pessoas caminhando suavemente ao redor da quadra e no calçadão (sem morros no fundo, sem placas de publicidade, sem torcida e sem juiz na praia; juiz NPC mantido apenas no Ginásio Olímpico) |
| 10.1 | Dez 2026 | Adicionado **Quiosque de Praia (Quiosque 31)** no fundo do ambiente Praia (`buildBeachKiosk()`): telhado piramidal de piaçava com franja no beiral, pilares escuros, piso com grama e meio-fio branco, balcão com luz quente, poltronas com almofadas laranja, vasos tropicais e pórtico rústico com placa "31", boia e cardápio |
| 10.2 | Dez 2026 | Adaptação completa para **celular (Mobile + PWA)**: modo horizontal obrigatório com aviso para girar em retrato, joystick virtual à esquerda, botões touch (`Saque`, `Ajeitar`, `Chutar`) à direita, giro de câmera por arraste na tela e zoom por pinça, HUD/menus responsivos e suporte a instalação como App (`manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`) |
| 10.3 | Dez 2026 | Adicionado **botão de Pause (`⏸`)** no canto superior direito (ou tecla `P`), abrindo menu com opções **Continuar** (`resumeGame()`) e **Voltar ao Menu** (`returnToMenu()`), compatível com desktop e celular |
| 11.0 | Dez 2026 | **Multiplayer Online 1v1** (`multiplayer.js` + `game.js`): menu "Jogar Online", salas públicas (descoberta em tempo real via MQTT WSS) e privadas, código de convite 6 dígitos, lobby de espera com status "Pronto" e início pelo anfitrião, sincronização em tempo real via WebRTC (PeerJS + STUN) entre redes diferentes, interpolação de personagens e bola, reconexão automática e exibição de ping (PC e celular) |
| 11.0.1 | Dez 2026 | **Ajustes Mobile do Multiplayer**: rolagem vertical fluida (`touch-action: pan-y`) nos menus e lista de salas públicas, `touch-action: manipulation` em botões/inputs, overlays responsivos alinhados ao topo no celular e atualização do cache PWA (`sw.js` v4) |
| 12.0 | Dez 2026 | **Sistema de Conta por Nick e Salvamento Automático** (`localStorage`): criação/edição de conta informando apenas o nick (sem senha/e-mail), substituição do nome padrão "Lucas" no placar, banners e multiplayer, estatísticas de carreira (`Vitórias • Derrotas • Pontos`), salvamento automático contínuo da partida solo com botão **▶ Continuar** ao reabrir o navegador, correção de `manifest.webmanifest` em `file://` e cache PWA (`sw.js` v5) |
| 13.0 | Dez 2026 | **Novas Arenas — Quintal da Casa & Em Cima do Avião**: adicionadas as arenas **Quintal da Casa** (`buildBackyardArena()`: gramado verde, cerca viva alta, caminho de bloquetes curvo, varanda elevada com degraus bege, parede de pedra, pilar branco, sacada de vidro e mesa de madeira) e **Em Cima do Avião** (`buildAirplaneArena()` + `updateAirplane()`: futmesa sobre a fuselagem/asas de um bimotor branco e vermelho com bases metálicas pretas, 2 grandes turbinas e painéis/rebites no dorso, voando acima de um mar de nuvens ao pôr do sol), disponíveis no modo solo e multiplayer online, com cache PWA (`sw.js` v7) |
| 13.1 | Dez 2026 | **Muro Marrom no Quintal da Casa**: adicionado muro marrom completo com textura de tijolos, pilaretes e acabamento superior contornando toda a casa e o quintal (`buildBackyardArena()`), com atualização de cache PWA (`sw.js` v8) |
| 14.0 | Dez 2026 | **Botão de Configurações (`⚙️`) no Canto Superior Direito**: modal de configurações com ativar/silenciar som, controle de volume geral (`SoundManager`) e remapeamento personalizado de teclas para **Sacar** (padrão `F`), **Ajeitar** (padrão `Z`) e **Chutar** (padrão `X`), com salvamento automático em `localStorage` (`futmesa_settings_v1`), atualização dinâmica das dicas na tela e cache PWA (`sw.js` v9) |
| 14.1 | Dez 2026 | **Configurações Adaptadas para Celular**: no modo touch (`isTouchDevice`), a tela de Configurações (`⚙️`) oculta o remapeamento de teclas e exibe apenas **Som** e **Ajustar Lado dos Botões** (`👉 Botões à Direita` ou `👈 Botões à Esquerda`, invertendo joystick e botões de ação via `#mobile-controls.swapped`), salvo em `localStorage` e cache PWA (`sw.js` v10) |
| 15.0 | Dez 2026 | **Novas Arenas — Arena das Lendas & Desafio das Ruas**: adicionadas as arenas **Arena das Lendas** (`buildLegendsArena()` + `updateLegends()`: piso em mármore escuro com veios dourados, tapete de gala vermelho, colunas monumentais, painel comemorativo, troféus giratórios em pedestais, camarotes VIP e chuva de confetes dourados) e **Desafio das Ruas** (`buildStreetArena()`: asfalto urbano, quadra de rua com linhas amarelas, alambrado metálico, muros grafitados, caixas de som, cones, postes de luz e prédios ao entardecer), disponíveis no modo solo e multiplayer online, com cache PWA (`sw.js` v11) |
| 15.1 | Dez 2026 | **Espectadores nas Novas Arenas**: adicionadas pessoas nas arquibancadas VIP da **Arena das Lendas** (`legendsSpectators`) e atrás do alambrado no **Desafio das Ruas** (`streetSpectators`) assistindo e vibrando durante a partida, com cache PWA (`sw.js` v12) |
| 16.0 | Dez 2026 | **Modo Carreira, Troféus e Arenas** (`career.js` + `index.html` + `game.js` + `multiplayer.js`): progressão em 6 arenas (**Quintal dos Craques** 0, **Praia** 150, **Desafio das Ruas** 300, **Ginásio Olímpico** 450, **Desafio nas Alturas** 500, **Arena das Lendas** 700), treinamento obrigatório na 1ª entrada, novo menu Jogar (**Carreira** vs **Treino**), IA progressiva em 6 níveis, sistema de troféus (`+30` vitória, `-20` derrota, `+20` bônus em 2 vitórias seguidas, proteção contra rebaixamento e penalidade por abandono), **Caminho dos Troféus** vertical, tela de resultado animada, bloqueio de arenas não disputadas no Treino e não desbloqueadas no Multiplayer, e cache PWA (`sw.js` v13) |
| 16.0.1 | Dez 2026 | **Correção de visibilidade inicial (`index.html`)**: ocultados por padrão os overlays `#play-mode-overlay`, `#trophy-road-overlay` e `#career-result-overlay` (`display: none`), garantindo abertura direta na tela inicial |
| 17.0 | Dez 2026 | **Poderes Especiais por Arena** (`powers.js` + `career.js` + `index.html` + `game.js`): sistema modular de habilidades exclusivas do Modo Carreira (até 3 cargas por partida, tecla `C` no PC e botão especial ao lado do saque no celular): **Teletransporte** (`🌀`, Desafio das Ruas), **Chute Foguete** (`🔥⚽`, Ginásio Olímpico) e **Chute Estratosférico** (`⬆️⚽`, Desafio nas Alturas), estrutura preparada para a **Arena das Lendas**, seletor de poderes desbloqueados no canto inferior direito do menu principal, animação especial de desbloqueio e cache PWA (`sw.js` v14) |
| 17.1 | Dez 2026 | **Tutorial Interativo (Treino Obrigatório e Aba de Treino)**: guia passo a passo em 4 etapas (**Movimentação**, **Saque**, **Ajeitar** e **Chute Final**) com card de progresso em tempo real (`#tutorial-hud-card`) e botão **🎓 TUTORIAL** (`#btn-diff-tutorial`), ativado automaticamente no Treino Obrigatório e acessível na aba de Treino, com cache PWA (`sw.js` v15) |
| 17.2 | Dez 2026 | **Frases Dinâmicas no Tutorial & Contador de Usos no PC**: adicionada faixa de instrução em tempo real (`#tutorial-action-phrase`) visível somente durante o tutorial indicando exatamente o que fazer a cada instante, e atualizado o ícone do poder no computador (`#hud-power-btn`) para exibir o contador de usos na partida (`Usos: X/3`) e cargas restantes, com cache PWA (`sw.js` v16) |

---

## 🛠️ Próximas Ideias (Backlog)

- [ ] Melhorar ainda mais o `[Z]` (ajeitar a bola) — feedback visual mais claro de quando está no alcance
- [ ] Partículas de confete ao marcar ponto
- [ ] Música de fundo ambiente (torcida barulhenta sintetizada)
- [ ] Placar animado com flash ao ponto
- [ ] Modo torneio (melhor de 3 sets)
- [x] Personagem com rosto do Lucas (textura custom)
- [ ] Skins alternativas para a mesa

---

## 📌 Decisões Técnicas Importantes

### Por que sem servidor Node/Python?
Nenhum dos dois estava no PATH da máquina. O projeto foi construído 100% client-side para funcionar via `file://` com duplo-clique no `JOGAR.bat`, sem nenhuma instalação.

### Por que Canvas 2D para texturas?
Carregamento de imagens externas via `THREE.TextureLoader` falha com CORS em `file://`. Todas as texturas (mesa, bola, camisas, placar, LED ribbon) são geradas proceduralmente com `<canvas>` e convertidas com `CanvasTexture`. Isso também permite personalização infinita sem arquivos de imagem.

### Como funciona o `[Z]` (ajeitar a bola)?
```
1. Usuário pressiona Z
2. controlBufferedTime = 0.75 (buffer de 750ms fica ativo)
3. A cada frame, tryExecuteControl() verifica:
   - distância horizontal à bola < 3.4m
   - bola do lado do jogador (z > -0.3)
   - bola acima do chão (y > 0.05)
   - bola não muito alta (y < 3.2)
4. Se as condições forem atendidas dentro do buffer → executa o controle
5. A bola é suavemente puxada para junto do jogador (lerp 0.8/0.2)
   e arremessada para cima (vel Y = 5.4) para configurar o próximo golpe
```

---

> 🎯 **Dica para retomar o desenvolvimento:**  
> Abra `c:\lucas\game.js` e procure por `// ---` para navegar entre as seções.  
> O `CONFIG` no topo é onde ficam todos os números principais (mesa, gravidade, velocidade, toques).

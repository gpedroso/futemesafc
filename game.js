// =================================================================
// FUTMESA OLÍMPICO 3D - JOGO DO LUCAS (VERSÃO 7.0 - ESTILO EA FC 26)
// - Torcida Hiper-Realista Estilo EA SPORTS FC 26
// - Torcedores Detalhados com Camisas do Brasil, Casacos, Bonés, Cachecóis e Bandeiras
// - Arquibancadas 360° Densas com Cadeiras de Estádio e Placas de LED Dinâmicas
// - Limite de 80 Toques, Câmera com Zoom e Jogabilidade Limpa
// =================================================================

// --- SISTEMA DE ÁUDIO SINTETIZADO ---
class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.muted = false;
    this.volume = 1.0;
  }
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }
  updateMasterGain() {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);
    }
  }
  setMuted(muted) {
    this.muted = Boolean(muted);
    this.updateMasterGain();
  }
  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, Number(vol)));
    this.updateMasterGain();
  }
  getOutputNode() {
    return this.masterGain || (this.ctx && this.ctx.destination);
  }
  playKick() {
    if (!this.ctx || this.muted || this.volume <= 0) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(35, this.ctx.currentTime + 0.16);
    gain.gain.setValueAtTime(0.85, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.16);
    osc.connect(gain);
    gain.connect(this.getOutputNode());
    osc.start();
    osc.stop(this.ctx.currentTime + 0.16);
  }
  playControl() {
    if (!this.ctx || this.muted || this.volume <= 0) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(160, this.ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.75, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(this.getOutputNode());
    osc.start();
    osc.stop(this.ctx.currentTime + 0.14);
  }
  playTableBounce() {
    if (!this.ctx || this.muted || this.volume <= 0) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(420, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(190, this.ctx.currentTime + 0.09);
    gain.gain.setValueAtTime(0.35, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.09);
    osc.connect(gain);
    gain.connect(this.getOutputNode());
    osc.start();
    osc.stop(this.ctx.currentTime + 0.09);
  }
  playWhistle() {
    if (!this.ctx || this.muted || this.volume <= 0) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2500, t);
    osc.frequency.setValueAtTime(3000, t + 0.07);
    osc.frequency.setValueAtTime(2600, t + 0.14);
    gain.gain.setValueAtTime(0.4, t);
    gain.gain.linearRampToValueAtTime(0.01, t + 0.32);
    osc.connect(gain);
    gain.connect(this.getOutputNode());
    osc.start();
    osc.stop(t + 0.32);
  }
  playPointCheer() {
    if (!this.ctx || this.muted || this.volume <= 0) return;
    const t = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + i * 0.08);
      gain.gain.setValueAtTime(0.24, t + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.01, t + i * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(this.getOutputNode());
      osc.start(t + i * 0.08);
      osc.stop(t + i * 0.08 + 0.25);
    });
  }

  playTeleport() {
    if (!this.ctx || this.muted || this.volume <= 0) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(1280, t + 0.14);
    osc.frequency.exponentialRampToValueAtTime(480, t + 0.26);
    gain.gain.setValueAtTime(0.32, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.28);
    osc.connect(gain);
    gain.connect(this.getOutputNode());
    osc.start(t);
    osc.stop(t + 0.29);
  }

  playRocketKick() {
    if (!this.ctx || this.muted || this.volume <= 0) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.28);
    gain.gain.setValueAtTime(0.45, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
    osc.connect(gain);
    gain.connect(this.getOutputNode());
    osc.start(t);
    osc.stop(t + 0.31);
  }

  playStratosphericKick() {
    if (!this.ctx || this.muted || this.volume <= 0) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, t);
    osc.frequency.exponentialRampToValueAtTime(920, t + 0.32);
    gain.gain.setValueAtTime(0.36, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.34);
    osc.connect(gain);
    gain.connect(this.getOutputNode());
    osc.start(t);
    osc.stop(t + 0.35);
  }
}

const sounds = new SoundManager();

// --- CONFIGURAÇÕES ---
const CONFIG = {
  tableLength: 4.75,
  tableWidth: 2.51,
  tableHeightCenter: 0.82,
  tableCurveDrop: 0.20,
  netHeight: 0.18,
  ballRadius: 0.11,
  gravity: 12.0,
  playerSpeed: 5.2,
  winningPoints: 11,
  maxTouches: 80
};

// --- MOTOR PRINCIPAL ---
class FutmesaGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.touches = 0;
    this.sideWithBall = 'player';
    this.scorePlayer = 0;
    this.scoreCpu = 0;
    this.roundOver = false;
    this.isPaused = false;
    this.server = 'player';
    this.isWaitingServe = true;
    this.difficulty = 'amador';
    this.gameMode = 'training'; // 'mandatory_training' | 'career' | 'training'
    this.currentMatchId = null;
    this.matchSettled = false;
    this.activePower = null;
    this.powerCharges = 0;
    this.armedPower = null;
    this.powerParticles = [];
    this.ballTrailType = null;
    this.ballTrailTimer = 0;
    this.ballTrailSpawnAccum = 0;
    this.tutorialActive = false;
    this.tutorialStep = 0;
    this.tutorialMoveTime = 0;
    this.tutorialStandalone = false;

    // Estado da Conta e Progresso Salvo
    this.accountStorageKey = 'futmesa_account_v1';
    this.account = null;
    this.isMatchActive = false;
    this.autoSaveAccum = 0;

    // Estado Multiplayer Online
    this.isOnline = false;
    this.onlineRole = null; // 'host' | 'guest'
    this.onlineHostName = 'Lucas';
    this.onlineGuestName = 'Player 2';
    this.multiplayer = new MultiplayerManager(this);
    this.netSyncAccum = 0;
    this.remoteTargetPos = new THREE.Vector3(0, 0, -(CONFIG.tableLength / 2 + 0.85));
    this.remoteTargetYaw = 0;
    this.remoteIsMoving = false;
    this.remoteBallTargetPos = new THREE.Vector3(0, 1.1, 0);
    this.remoteBallTargetVel = new THREE.Vector3(0, 0, 0);
    this.hasRemoteBallSnapshot = false;

    this.controlBufferedTime = 0;

    // Rastreamento
    this.lastHitter = 'player';
    this.tableBouncesThisTurn = 0;
    this.lastBouncedSide = null;

    // Câmera e Zoom
    this.keys = {};
    this.mouseLook = { yaw: 0, pitch: 0.12 };
    this.cameraZoom = 2.9;
    this.camCurrentPos = new THREE.Vector3(0, 2.1, 5.5);
    this.isPointerLocked = false;
    this.isTouchDevice = ('ontouchstart' in window) ||
      (navigator.maxTouchPoints > 0) ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    this.joystickInput = { x: 0, y: 0 };

    // Torcedores para animação EA FC
    this.crowdMembers = [];
    this.celebrationIntensity = 0;
    this.arena = 'gym';
    this.settingsStorageKey = 'futmesa_settings_v1';
    this.defaultSettings = {
      soundEnabled: true,
      soundVolume: 100,
      mobileButtonsSide: 'right',
      keybinds: {
        serve: 'KeyF',
        control: 'KeyZ',
        kick: 'KeyX'
      }
    };
    this.settings = this.loadSettings();
    this.listeningKeyAction = null;
    this.settingsPausedGame = false;
    this.beachAnimatedWaves = [];
    this.beachWalkers = [];
    this.oceanTex = null;
    this.airplaneSeaTex = null;
    this.airplaneClouds = [];
    this.airplaneGroupRoot = null;
    this.legendsConfetti = [];
    this.legendsTrophies = [];
    this.legendsSpectators = [];
    this.streetSpectators = [];

    this.diffBadge = document.getElementById('current-diff-badge');

    this.initThree();
    this.gymGroup = new THREE.Group();
    this.beachGroup = new THREE.Group();
    this.backyardGroup = new THREE.Group();
    this.airplaneGroup = new THREE.Group();
    this.legendsGroup = new THREE.Group();
    this.streetGroup = new THREE.Group();
    this.beachGroup.visible = false;
    this.backyardGroup.visible = false;
    this.airplaneGroup.visible = false;
    this.legendsGroup.visible = false;
    this.streetGroup.visible = false;
    this.scene.add(this.gymGroup);
    this.scene.add(this.beachGroup);
    this.scene.add(this.backyardGroup);
    this.scene.add(this.airplaneGroup);
    this.scene.add(this.legendsGroup);
    this.scene.add(this.streetGroup);

    this.buildOlympicGym();
    this.buildFC26Grandstands();
    this.buildBeachArena();
    this.buildBackyardArena();
    this.buildAirplaneArena();
    this.buildLegendsArena();
    this.buildStreetArena();
    this.buildUltraVisibleTable();
    this.buildRefereeNPC();
    this.buildBall();
    this.buildCharacters();
    this.setupEvents();

    this.setArena('gym');
    this.resetRound('player');
    this.initAccountSystem();
    this.applySettingsToGame();
    this.setupSettingsEvents();
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  setDifficulty(level) {
    this.difficulty = level;
    if (window.CareerSystem) {
      const params = CareerSystem.getAiParamsForDifficulty(level);
      this.diffBadge.innerText = `MODO: ${params.label}`;
      this.diffBadge.className = params.badgeClass;
      return;
    }
    if (level === 'amador') {
      this.diffBadge.innerText = 'MODO: AMADOR';
      this.diffBadge.className = 'difficulty-badge';
    } else {
      this.diffBadge.innerText = 'MODO: AVANÇADO';
      this.diffBadge.className = 'difficulty-badge advanced';
    }
  }

  setArena(arenaType) {
    this.arena = arenaType;
    const isGym = (arenaType === 'gym');
    const isBeach = (arenaType === 'beach');
    const isBackyard = (arenaType === 'backyard');
    const isAirplane = (arenaType === 'airplane');
    const isLegends = (arenaType === 'legends');
    const isStreet = (arenaType === 'street');

    if (this.gymGroup) this.gymGroup.visible = isGym;
    if (this.beachGroup) this.beachGroup.visible = isBeach;
    if (this.backyardGroup) this.backyardGroup.visible = isBackyard;
    if (this.airplaneGroup) this.airplaneGroup.visible = isAirplane;
    if (this.legendsGroup) this.legendsGroup.visible = isLegends;
    if (this.streetGroup) this.streetGroup.visible = isStreet;

    if (isBeach) {
      this.scene.background = new THREE.Color(0x60a5fa);
      this.scene.fog = new THREE.FogExp2(0xbae6fd, 0.0055);
      this.ambientLight.color.setHex(0xfffbeb);
      this.ambientLight.intensity = 0.78;
      this.tableSpot.intensity = 0.35;
      this.sunLight.intensity = 1.35;
      this.light1.intensity = 0.4;
      this.light2.intensity = 0.35;
    } else if (isBackyard) {
      this.scene.background = new THREE.Color(0x7dd3fc);
      this.scene.fog = new THREE.FogExp2(0xdbeafe, 0.0045);
      this.ambientLight.color.setHex(0xffffff);
      this.ambientLight.intensity = 0.82;
      this.tableSpot.intensity = 0.35;
      this.sunLight.intensity = 1.3;
      this.light1.intensity = 0.45;
      this.light2.intensity = 0.4;
    } else if (isAirplane) {
      this.scene.background = new THREE.Color(0x38bdf8);
      this.scene.fog = new THREE.FogExp2(0xbae6fd, 0.0022);
      this.ambientLight.color.setHex(0xf8fafc);
      this.ambientLight.intensity = 0.85;
      this.tableSpot.intensity = 0.4;
      this.sunLight.intensity = 1.4;
      this.light1.intensity = 0.45;
      this.light2.intensity = 0.45;
    } else if (isLegends) {
      this.scene.background = new THREE.Color(0x090814);
      this.scene.fog = new THREE.FogExp2(0x0d0b1a, 0.011);
      this.ambientLight.color.setHex(0xfef3c7);
      this.ambientLight.intensity = 0.65;
      this.tableSpot.intensity = 2.05;
      this.sunLight.intensity = 0.3;
      this.light1.intensity = 0.75;
      this.light2.intensity = 0.75;
    } else if (isStreet) {
      this.scene.background = new THREE.Color(0x3b1d36);
      this.scene.fog = new THREE.FogExp2(0x432338, 0.0065);
      this.ambientLight.color.setHex(0xffedd5);
      this.ambientLight.intensity = 0.72;
      this.tableSpot.intensity = 1.1;
      this.sunLight.intensity = 1.15;
      this.light1.intensity = 0.65;
      this.light2.intensity = 0.6;
    } else {
      this.scene.background = new THREE.Color(0x060c18);
      this.scene.fog = new THREE.FogExp2(0x060c18, 0.012);
      this.ambientLight.color.setHex(0xffffff);
      this.ambientLight.intensity = 0.55;
      this.tableSpot.intensity = 1.85;
      this.sunLight.intensity = 0;
      this.light1.intensity = 0.6;
      this.light2.intensity = 0.5;
    }

    const locEl = document.getElementById('broadcast-loc');
    const cardTitle = document.getElementById('arena-card-title');
    const cardLine1 = document.getElementById('arena-card-line1');
    const arenaMeta = {
      gym: {
        loc: 'RIO DE JANEIRO, BRASIL',
        title: '🏟️ Estádio FIFA Style',
        line: 'Torcida densa idêntica às fotos do EA FC'
      },
      beach: {
        loc: 'COPACABANA, RIO DE JANEIRO',
        title: '🏖️ Praia de Copacabana',
        line: 'Areia dourada, mar com ondas e calçadão do Rio'
      },
      backyard: {
        loc: 'QUINTAL RESIDENCIAL',
        title: '🏡 Quintal da Casa',
        line: 'Gramado verde, cerca viva e varanda de pedra'
      },
      airplane: {
        loc: 'ACIMA DAS NUVENS • ALTITUDE DE CRUZEIRO',
        title: '✈️ Em Cima do Avião',
        line: 'No topo do avião branco e vermelho acima das nuvens ao pôr do sol'
      },
      legends: {
        loc: 'HALL DA FAMA • GALA MUNDIAL',
        title: '🏆 Arena das Lendas',
        line: 'Mármore, colunas douradas, troféus e chuva de confetes'
      },
      street: {
        loc: 'TORNEIO URBANO • CENTRO',
        title: '🏙️ Desafio das Ruas',
        line: 'Asfalto, alambrado, grafite e torneio de rua ao entardecer'
      }
    }[arenaType] || {
      loc: 'RIO DE JANEIRO, BRASIL',
      title: '🏟️ Estádio FIFA Style',
      line: 'Torcida densa idêntica às fotos do EA FC'
    };
    if (locEl) locEl.innerText = arenaMeta.loc;
    if (cardTitle) cardTitle.innerText = arenaMeta.title;
    if (cardLine1) cardLine1.innerText = arenaMeta.line;
  }

  initThree() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x060c18);
    this.scene.fog = new THREE.FogExp2(0x060c18, 0.012);

    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      160
    );

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    this.scene.add(this.ambientLight);

    // Refletor principal sobre a mesa (Ginásio)
    this.tableSpot = new THREE.SpotLight(0xffffff, 1.85);
    this.tableSpot.position.set(0, 9.5, 0);
    this.tableSpot.target.position.set(0, 0.75, 0);
    this.tableSpot.angle = Math.PI / 3.8;
    this.tableSpot.penumbra = 0.35;
    this.tableSpot.castShadow = true;
    this.tableSpot.shadow.mapSize.width = 2048;
    this.tableSpot.shadow.mapSize.height = 2048;
    this.scene.add(this.tableSpot);
    this.scene.add(this.tableSpot.target);

    // Sol tropical da Praia
    this.sunLight = new THREE.DirectionalLight(0xfff7ed, 0);
    this.sunLight.position.set(22, 26, -30);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 90;
    this.sunLight.shadow.camera.left = -20;
    this.sunLight.shadow.camera.right = 20;
    this.sunLight.shadow.camera.top = 20;
    this.sunLight.shadow.camera.bottom = -20;
    this.scene.add(this.sunLight);

    // Iluminação do estádio estilo broadcast EA FC
    this.light1 = new THREE.DirectionalLight(0x93c5fd, 0.6);
    this.light1.position.set(-14, 15, 14);
    this.scene.add(this.light1);

    this.light2 = new THREE.DirectionalLight(0xfef08a, 0.5);
    this.light2.position.set(14, 15, -14);
    this.scene.add(this.light2);
  }

  buildOlympicGym() {
    const floorCanvas = document.createElement('canvas');
    floorCanvas.width = 512;
    floorCanvas.height = 512;
    const ctx = floorCanvas.getContext('2d');
    ctx.fillStyle = '#b3783c';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 512; i += 16) {
      ctx.fillStyle = i % 32 === 0 ? '#9c6630' : '#bb8044';
      ctx.fillRect(0, i, 512, 14);
      ctx.fillStyle = '#7a4e22';
      ctx.fillRect(0, i + 14, 512, 2);
    }
    const floorTex = new THREE.CanvasTexture(floorCanvas);
    floorTex.wrapS = THREE.RepeatWrapping;
    floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(14, 14);

    const floorGeo = new THREE.PlaneGeometry(54, 54);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.28,
      metalness: 0.15
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.gymGroup.add(floor);

    // Tapete olímpico azul ao redor da mesa ampliada em 20%
    const carpetGeo = new THREE.PlaneGeometry(14.0, 23.0);
    const carpetMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a,
      roughness: 0.55
    });
    const carpet = new THREE.Mesh(carpetGeo, carpetMat);
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.y = 0.005;
    carpet.receiveShadow = true;
    this.gymGroup.add(carpet);

    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const createLine = (w, h, x, z) => {
      const lineMesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lineMat);
      lineMesh.rotation.x = -Math.PI / 2;
      lineMesh.position.set(x, 0.008, z);
      this.gymGroup.add(lineMesh);
    };
    // Linhas proporcionais à mesa nova (5.18m x 2.74m)
    createLine(13.2, 0.08, 0, -11.0);
    createLine(13.2, 0.08, 0, 11.0);
    createLine(0.08, 22.0, -6.6, 0);
    createLine(0.08, 22.0, 6.6, 0);
    createLine(13.2, 0.06, 0, 0);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0x050912, roughness: 0.95 });
    const createWall = (w, h, x, y, z, rotY) => {
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallMat);
      wall.position.set(x, y, z);
      wall.rotation.y = rotY;
      this.gymGroup.add(wall);
    };
    createWall(54, 16, 0, 8, -27, 0);
    createWall(54, 16, 0, 8, 27, Math.PI);
    createWall(54, 16, -27, 8, 0, Math.PI / 2);
    createWall(54, 16, 27, 8, 0, -Math.PI / 2);

    // Quadros históricos em preto e branco nas paredes (estilo foto Real Madrid lounge)
    const createPhotoFrame = (x, y, z, rotY, title) => {
      const frameGroup = new THREE.Group();
      frameGroup.position.set(x, y, z);
      frameGroup.rotation.y = rotY;

      // Moldura externa escura com borda dourada
      const borderMesh = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 1.8, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
      );
      frameGroup.add(borderMesh);

      // Canvas da foto clássica de futebol
      const pCanvas = document.createElement('canvas');
      pCanvas.width = 256;
      pCanvas.height = 192;
      const pCtx = pCanvas.getContext('2d');
      pCtx.fillStyle = '#0f172a';
      pCtx.fillRect(0, 0, 256, 192);

      // Foto sépia / P&B vintage
      const grad = pCtx.createLinearGradient(0, 0, 256, 192);
      grad.addColorStop(0, '#334155');
      grad.addColorStop(0.5, '#64748b');
      grad.addColorStop(1, '#1e293b');
      pCtx.fillStyle = grad;
      pCtx.fillRect(12, 12, 232, 168);

      // Silhuetas de jogadores históricos
      pCtx.fillStyle = '#090d16';
      pCtx.beginPath();
      pCtx.arc(100, 70, 16, 0, Math.PI * 2);
      pCtx.arc(156, 75, 14, 0, Math.PI * 2);
      pCtx.fill();
      pCtx.fillRect(86, 86, 28, 55);
      pCtx.fillRect(144, 89, 24, 52);

      pCtx.fillStyle = '#f8fafc';
      pCtx.font = 'bold 12px Arial';
      pCtx.textAlign = 'center';
      pCtx.fillText(title, 128, 172);

      const pTex = new THREE.CanvasTexture(pCanvas);
      const picMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2.2, 1.6),
        new THREE.MeshBasicMaterial({ map: pTex })
      );
      picMesh.position.z = 0.05;
      frameGroup.add(picMesh);

      this.gymGroup.add(frameGroup);
    };

    createPhotoFrame(-18, 5.5, -26.8, 0, 'REAL MADRID LEGENDS');
    createPhotoFrame(18, 5.5, -26.8, 0, 'FUTMESA WORLD CUP');
    createPhotoFrame(-18, 5.5, 26.8, Math.PI, 'HISTORIC GOALS');
    createPhotoFrame(18, 5.5, 26.8, Math.PI, 'SPURS MEMORIES');
  }

  // --- ARQUIBANCADAS COM TORCIDA HIPER-REALISTA ESTILO EA SPORTS FC 26 / FIFA ---
  // (Inspirada fielmente nas fotos dos torcedores do Real Madrid e do Tottenham)
  buildFC26Grandstands() {
    const numTiers = 4;
    const tierWidth = 1.15;
    const tierHeight = 0.62;
    const stepMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
    const seatBaseMat = new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.4 });
    const seatBackMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 });
    const metalRailMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.2 });

    // Gerador de textura procedural para camisas oficiais do EA FC / FIFA
    const createShirtTexture = (type) => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');

      if (type === 'real_madrid') {
        // CAMISA DO REAL MADRID (FOTO 1: Torcedora e Torcedor da direita)
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 256, 256);

        // Listras douradas / pretas nos ombros
        ctx.fillStyle = '#eab308';
        ctx.fillRect(20, 0, 8, 70);
        ctx.fillRect(36, 0, 8, 70);
        ctx.fillRect(212, 0, 8, 70);
        ctx.fillRect(228, 0, 8, 70);

        // Patrocínio "Emirates FLY BETTER"
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 22px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Emirates', 128, 130);
        ctx.font = 'bold 13px Arial';
        ctx.fillText('FLY BETTER', 128, 150);

        // Escudo Real Madrid
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(70, 75, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath();
        ctx.arc(70, 75, 10, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'tottenham') {
        // CAMISA DO TOTTENHAM (FOTO 2: Torcedora no centro gritando)
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 256, 256);

        // Mangas e gola azul marinho
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 60, 256);
        ctx.fillRect(196, 0, 60, 256);
        ctx.fillRect(60, 0, 136, 32);

        // Logo vermelho característico "AIA"
        ctx.fillStyle = '#dc2626';
        ctx.font = '900 42px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('AIA', 128, 145);

        // Escudo Spurs (Galo sobre a bola)
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(85, 75, 10, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'burgundy_polo') {
        // POLO VINHO / BORDEAUX (FOTO 1: Torcedor de bigode na esquerda)
        ctx.fillStyle = '#7f1d1d'; // Crimson profundo
        ctx.fillRect(0, 0, 256, 256);

        // Padrão textura piquet
        ctx.fillStyle = 'rgba(0,0,0,0.08)';
        for (let y = 0; y < 256; y += 8) {
          ctx.fillRect(0, y, 256, 3);
        }

        // Gola polo aberta e botões
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(116, 20, 24, 70);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(128, 45, 3, 0, Math.PI * 2);
        ctx.arc(128, 65, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'grey_henley') {
        // CAMISETA HENLEY CINZA MESCLA (FOTO 1: Torcedor sorridente ao lado)
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(0, 0, 256, 256);

        // Textura mescla
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        for (let y = 0; y < 256; y += 4) {
          ctx.fillRect(0, y, 256, 2);
        }

        // Abertura henley com botões
        ctx.fillStyle = '#64748b';
        ctx.fillRect(120, 15, 16, 65);
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(128, 35, 2.5, 0, Math.PI * 2);
        ctx.arc(128, 55, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'blue_checkered') {
        // POLO XADREZ AZUL GEOMÉTRICA (FOTO 1: Torcedor loiro na ponta direita)
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(0, 0, 256, 256);

        ctx.fillStyle = '#2563eb';
        for (let x = 0; x < 256; x += 64) {
          for (let y = 0; y < 256; y += 64) {
            if ((x / 64 + y / 64) % 2 === 0) {
              ctx.fillRect(x, y, 64, 64);
            }
          }
        }
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(112, 10, 32, 60);
      } else if (type === 'red_polo') {
        // POLO VERMELHA (FOTO 2: Torcedor de boné ao lado da torcedora)
        ctx.fillStyle = '#b91c1c';
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(115, 15, 26, 65);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(128, 38, 3, 0, Math.PI * 2);
        ctx.arc(128, 58, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'brazil_home') {
        // CAMISA DO BRASIL CANARINHO
        ctx.fillStyle = '#facc15';
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#15803d';
        ctx.fillRect(80, 0, 96, 28);
        ctx.beginPath();
        ctx.arc(75, 80, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1d4ed8';
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('10', 128, 140);
      } else {
        // MOLETOM ESCURO CASUAL
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#334155';
        ctx.fillRect(100, 20, 56, 25);
      }

      return new THREE.CanvasTexture(c);
    };

    // Coleção de texturas EA FC pré-renderizadas
    const textures = {
      real_madrid: createShirtTexture('real_madrid'),
      tottenham: createShirtTexture('tottenham'),
      burgundy_polo: createShirtTexture('burgundy_polo'),
      grey_henley: createShirtTexture('grey_henley'),
      blue_checkered: createShirtTexture('blue_checkered'),
      red_polo: createShirtTexture('red_polo'),
      brazil_home: createShirtTexture('brazil_home'),
      dark_hoodie: createShirtTexture('dark_hoodie')
    };

    const fanStyles = [
      { texture: textures.real_madrid, pantsColor: 0x1e293b, name: 'real_fan_1', skin: 0xf5d0b0, hair: 0x1f1a17, hairStyle: 'female_long' },
      { texture: textures.tottenham, pantsColor: 0x334155, name: 'spurs_girl', skin: 0xf3ceb4, hair: 0x3d2719, hairStyle: 'screaming_brunette' },
      { texture: textures.burgundy_polo, pantsColor: 0x0f172a, name: 'mustache_guy', skin: 0xdfab7b, hair: 0x17120e, hairStyle: 'mustache' },
      { texture: textures.grey_henley, pantsColor: 0x1e293b, name: 'henley_smile', skin: 0xf6d3b3, hair: 0x5b3820, hairStyle: 'parted' },
      { texture: textures.blue_checkered, pantsColor: 0x0f172a, name: 'checkered_blonde', skin: 0xfce7d0, hair: 0xd4a373, hairStyle: 'blonde' },
      { texture: textures.red_polo, pantsColor: 0x1d4ed8, name: 'red_cap_fan', skin: 0xdfab7b, hair: 0x17120e, hairStyle: 'cap_backwards' },
      { texture: textures.real_madrid, pantsColor: 0xffffff, name: 'real_fan_2', skin: 0xaa724b, hair: 0x0f172a, hairStyle: 'short' },
      { texture: textures.brazil_home, pantsColor: 0x1d4ed8, name: 'brazil_fan', skin: 0xaa724b, hair: 0x17120e, hairStyle: 'short' }
    ];

    const createGrandstand = (axis, sign, startDist, length, bannerText) => {
      const group = new THREE.Group();

      for (let t = 0; t < numTiers; t++) {
        const distFromCenter = startDist + t * tierWidth;
        const stepH = (t + 1) * tierHeight;
        const posY = stepH * 0.5;

        let stepGeo, posX, posZ;
        if (axis === 'x') {
          posX = sign * distFromCenter;
          posZ = 0;
          stepGeo = new THREE.BoxGeometry(tierWidth, stepH, length);
        } else {
          posX = 0;
          posZ = sign * distFromCenter;
          stepGeo = new THREE.BoxGeometry(length, stepH, tierWidth);
        }

        const stepMesh = new THREE.Mesh(stepGeo, stepMat);
        stepMesh.position.set(posX, posY, posZ);
        stepMesh.castShadow = true;
        stepMesh.receiveShadow = true;
        group.add(stepMesh);

        // Corrimão tubular cromado na frente do degrau
        const railGeo = new THREE.CylinderGeometry(0.02, 0.02, length, 8);
        const rail = new THREE.Mesh(railGeo, metalRailMat);
        if (axis === 'x') {
          rail.rotation.x = Math.PI / 2;
          rail.position.set(posX - sign * (tierWidth * 0.42), stepH + 0.35, 0);
        } else {
          rail.rotation.z = Math.PI / 2;
          rail.position.set(0, stepH + 0.35, posZ - sign * (tierWidth * 0.42));
        }
        group.add(rail);

        // Cadeiras com assento e encosto
        const topY = stepH;
        for (let p = -length * 0.45; p <= length * 0.45; p += 0.95) {
          let seatX = posX;
          let seatZ = posZ;
          if (axis === 'x') seatZ = p;
          else seatX = p;

          const seatGroup = new THREE.Group();
          seatGroup.position.set(seatX, topY, seatZ);
          if (axis === 'x') {
            seatGroup.rotation.y = (sign === -1) ? Math.PI / 2 : -Math.PI / 2;
          } else {
            seatGroup.rotation.y = (sign === -1) ? 0 : Math.PI;
          }

          const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.08, 0.45), seatBaseMat);
          seatBase.position.set(0, 0.04, 0.04);
          seatGroup.add(seatBase);

          const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.42, 0.08), seatBackMat);
          seatBack.position.set(0, 0.25, -0.18);
          seatGroup.add(seatBack);
          group.add(seatGroup);

          // MODELO DO TORCEDOR EA FC 26
          const fanGroup = new THREE.Group();
          fanGroup.position.set(seatX, topY + 0.08, seatZ);
          if (axis === 'x') {
            fanGroup.rotation.y = (sign === -1) ? Math.PI / 2 : -Math.PI / 2;
          } else {
            fanGroup.rotation.y = (sign === -1) ? 0 : Math.PI;
          }

          const style = fanStyles[Math.floor(Math.random() * fanStyles.length)];

          // 1. Pernas sentadas
          const pantsMat = new THREE.MeshStandardMaterial({ color: style.pantsColor, roughness: 0.7 });
          const legGeo = new THREE.BoxGeometry(0.12, 0.35, 0.12);
          const legL = new THREE.Mesh(legGeo, pantsMat);
          legL.position.set(-0.13, 0.16, 0.14);
          legL.rotation.x = Math.PI / 3;
          fanGroup.add(legL);

          const legR = legL.clone();
          legR.position.x = 0.13;
          fanGroup.add(legR);

          // Tênis
          const shoeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 });
          const shoeL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.18), shoeMat);
          shoeL.position.set(-0.13, 0.04, 0.28);
          fanGroup.add(shoeL);
          const shoeR = shoeL.clone();
          shoeR.position.x = 0.13;
          fanGroup.add(shoeR);

          // 2. Tronco com a textura da camisa do EA FC
          const shirtMat = new THREE.MeshStandardMaterial({ map: style.texture, roughness: 0.55 });
          const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.18, 0.52, 12), shirtMat);
          torso.position.y = 0.48;
          torso.castShadow = true;
          fanGroup.add(torso);

          // 3. Cabeça e Rosto
          const skinMat = new THREE.MeshStandardMaterial({ color: style.skin, roughness: 0.8 });
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), skinMat);
          head.position.y = 0.90;
          head.castShadow = true;
          fanGroup.add(head);

          // Detalhes faciais únicos dos personagens das fotos:
          if (style.hairStyle === 'mustache') {
            // Bigode estilo foto 1 (torcedor camisa vinho)
            const stacheMesh = new THREE.Mesh(
              new THREE.BoxGeometry(0.10, 0.03, 0.04),
              new THREE.MeshStandardMaterial({ color: 0x111827 })
            );
            stacheMesh.position.set(0, 0.88, 0.13);
            fanGroup.add(stacheMesh);
          } else if (style.hairStyle === 'screaming_brunette') {
            // Boca aberta gritando / comemorando (foto 2 torcedora Tottenham)
            const mouthMesh = new THREE.Mesh(
              new THREE.BoxGeometry(0.06, 0.04, 0.02),
              new THREE.MeshBasicMaterial({ color: 0x09090b })
            );
            mouthMesh.position.set(0, 0.87, 0.138);
            fanGroup.add(mouthMesh);
          }

          // Cabelo / Penteado / Boné
          if (style.hairStyle === 'cap_backwards') {
            // Boné virado para trás (estilo foto 2)
            const capMat = new THREE.MeshStandardMaterial({ color: 0x0284c7 });
            const cap = new THREE.Mesh(new THREE.SphereGeometry(0.146, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2), capMat);
            cap.position.y = 0.94;
            fanGroup.add(cap);
            const visor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, 0.12), capMat);
            visor.position.set(0, 0.93, -0.13); // virado para trás!
            fanGroup.add(visor);
          } else if (style.hairStyle === 'female_long') {
            // Cabelo longo castanho / moreno com rabo de cavalo (foto 1 moça do Real Madrid)
            const hairMat = new THREE.MeshStandardMaterial({ color: style.hair, roughness: 0.9 });
            const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.146, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2), hairMat);
            hairCap.position.y = 0.94;
            fanGroup.add(hairCap);
            const ponytail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.03, 0.32, 8), hairMat);
            ponytail.position.set(0, 0.86, -0.17);
            ponytail.rotation.x = -Math.PI / 4;
            fanGroup.add(ponytail);
          } else {
            // Cabelo curto modelado
            const hairMat = new THREE.MeshStandardMaterial({ color: style.hair, roughness: 0.9 });
            const hair = new THREE.Mesh(new THREE.SphereGeometry(0.146, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2.1), hairMat);
            hair.position.y = 0.93;
            fanGroup.add(hair);
          }

          // 4. POSES DE COMEMORAÇÃO E ACESSÓRIOS DO EA FC 26
          // (Punho alto como na Foto 1, torcida gritando Foto 2, cachecóis e bandeiras)
          const poseRoll = Math.random();
          let archetype = 'cheer';
          let armL, armR, propMesh = null;
          const armGeo = new THREE.CylinderGeometry(0.045, 0.04, 0.38, 8);
          armL = new THREE.Mesh(armGeo, shirtMat);
          armR = new THREE.Mesh(armGeo, shirtMat);

          if (poseRoll < 0.28) {
            // ARQUÉTIPO 1: BRAÇO ERGUIDO BEM ALTO COM O PUNHO FECHADO NO AR (ÍCONE DA FOTO 1)
            archetype = 'fist_high';
            armL.position.set(-0.24, 0.52, 0.05);
            armL.rotation.z = Math.PI / 4;

            // Braço direito estendido verticalmente para o céu
            armR.position.set(0.24, 0.76, 0.05);
            armR.rotation.z = -Math.PI / 1.15;

            // Punho cerrado no ar
            const fist = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), skinMat);
            fist.position.y = -0.22;
            armR.add(fist);
          } else if (poseRoll < 0.50) {
            // ARQUÉTIPO 2: TORCEDOR COM CACHECOL ESTICADO COM AS DUAS MÃOS ("¡POR SIEMPRE REAL MADRID!")
            archetype = 'scarf';
            armL.position.set(-0.24, 0.62, 0.05);
            armL.rotation.z = Math.PI / 1.35;
            armR.position.set(0.24, 0.62, 0.05);
            armR.rotation.z = -Math.PI / 1.35;

            const scarfCanvas = document.createElement('canvas');
            scarfCanvas.width = 256;
            scarfCanvas.height = 64;
            const sCtx = scarfCanvas.getContext('2d');
            sCtx.fillStyle = '#ffffff';
            sCtx.fillRect(0, 0, 256, 64);
            sCtx.fillStyle = '#1d4ed8';
            sCtx.fillRect(0, 0, 256, 12);
            sCtx.fillRect(0, 52, 256, 12);
            sCtx.fillStyle = '#0f172a';
            sCtx.font = '900 16px Arial';
            sCtx.textAlign = 'center';
            sCtx.fillText('REAL MADRID CF', 128, 38);

            const scarfTex = new THREE.CanvasTexture(scarfCanvas);
            propMesh = new THREE.Mesh(
              new THREE.PlaneGeometry(0.72, 0.18),
              new THREE.MeshBasicMaterial({ map: scarfTex, side: THREE.DoubleSide })
            );
            propMesh.position.set(0, 1.25, 0.08);
            fanGroup.add(propMesh);
          } else if (poseRoll < 0.72) {
            // ARQUÉTIPO 3: GRITANDO E COMEMORANDO COM OS DOIS BRAÇOS (FOTO 2 TOTTENHAM)
            archetype = 'screaming_cheer';
            armL.position.set(-0.26, 0.60, 0.1);
            armL.rotation.z = Math.PI / 2.2;
            armL.rotation.x = -Math.PI / 5;

            armR.position.set(0.26, 0.60, 0.1);
            armR.rotation.z = -Math.PI / 2.2;
            armR.rotation.x = -Math.PI / 5;
          } else {
            // ARQUÉTIPO 4: BANDEIRA TREMULANDO NO MASTRO
            archetype = 'flag';
            armL.position.set(-0.22, 0.52, 0.05);
            armL.rotation.z = Math.PI / 3;
            armR.position.set(0.22, 0.65, 0.1);
            armR.rotation.z = -Math.PI / 1.4;

            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.95, 6), metalRailMat);
            pole.position.set(0.32, 0.95, 0.15);
            pole.rotation.z = -Math.PI / 6;

            const flagCanvas = document.createElement('canvas');
            flagCanvas.width = 128;
            flagCanvas.height = 96;
            const fCtx = flagCanvas.getContext('2d');
            fCtx.fillStyle = '#ffffff';
            fCtx.fillRect(0, 0, 128, 96);
            fCtx.fillStyle = '#eab308';
            fCtx.fillRect(0, 0, 128, 16);
            fCtx.fillRect(0, 80, 128, 16);
            fCtx.fillStyle = '#1e3a8a';
            fCtx.font = '900 18px Arial';
            fCtx.textAlign = 'center';
            fCtx.fillText('MADRID', 64, 54);

            const flagTex = new THREE.CanvasTexture(flagCanvas);
            const flagCloth = new THREE.Mesh(
              new THREE.PlaneGeometry(0.48, 0.34),
              new THREE.MeshBasicMaterial({ map: flagTex, side: THREE.DoubleSide })
            );
            flagCloth.position.set(0.20, 0.28, 0);
            pole.add(flagCloth);
            propMesh = pole;
            fanGroup.add(pole);
          }

          fanGroup.add(armL);
          fanGroup.add(armR);

          fanGroup.userData = {
            baseY: fanGroup.position.y,
            phase: Math.random() * Math.PI * 2,
            speed: 2.3 + Math.random() * 2.4,
            archetype,
            armL,
            armR,
            propMesh
          };

          this.crowdMembers.push(fanGroup);
          group.add(fanGroup);
        }
      }

      // Painéis digitais de LED Ribbon estilo EA SPORTS FC ao redor do gramado
      const ledCanvas = document.createElement('canvas');
      ledCanvas.width = 1024;
      ledCanvas.height = 128;
      const lCtx = ledCanvas.getContext('2d');
      lCtx.fillStyle = '#0a0f1d';
      lCtx.fillRect(0, 0, 1024, 128);

      lCtx.fillStyle = '#38bdf8';
      lCtx.fillRect(0, 0, 1024, 8);
      lCtx.fillRect(0, 120, 1024, 8);

      lCtx.fillStyle = '#f8fafc';
      lCtx.font = '900 36px Arial';
      lCtx.textAlign = 'center';
      lCtx.textBaseline = 'middle';
      lCtx.fillText(`⚽ EA SPORTS FC 26 • FUTMESA PRO • ${bannerText} • #LUCAS10 ⚽`, 512, 64);

      const ledTex = new THREE.CanvasTexture(ledCanvas);
      const ledMat = new THREE.MeshBasicMaterial({ map: ledTex });
      const ledMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.min(20, length * 0.9), 1.15),
        ledMat
      );

      if (axis === 'x') {
        ledMesh.position.set(sign * (startDist - tierWidth * 0.45), 0.65, 0);
        ledMesh.rotation.y = (sign === -1) ? Math.PI / 2 : -Math.PI / 2;
      } else {
        ledMesh.position.set(0, 0.65, sign * (startDist - tierWidth * 0.45));
        ledMesh.rotation.y = (sign === -1) ? 0 : Math.PI;
      }
      group.add(ledMesh);

      // FAIXAS SUSPENSAS NO ALTO DA ARQUIBANCADA (IGUAL DA FOTO REAL MADRID "¡POR SIEMPRE REAL MADRID!" E "SINCE 1902")
      const bannerCanvas = document.createElement('canvas');
      bannerCanvas.width = 512;
      bannerCanvas.height = 96;
      const bCtx = bannerCanvas.getContext('2d');
      bCtx.fillStyle = '#f8fafc';
      bCtx.fillRect(0, 0, 512, 96);
      bCtx.lineWidth = 6;
      bCtx.strokeStyle = '#1e3a8a';
      bCtx.strokeRect(3, 3, 506, 90);
      bCtx.fillStyle = '#0f172a';
      bCtx.font = '900 24px Arial';
      bCtx.textAlign = 'center';
      bCtx.fillText(bannerText, 256, 46);
      bCtx.font = 'bold 15px Arial';
      bCtx.fillStyle = '#eab308';
      bCtx.fillText('★ OFFICIAL MATCHDAY ATMOSPHERE ★', 256, 75);

      const bannerTex = new THREE.CanvasTexture(bannerCanvas);
      const hangingBanner = new THREE.Mesh(
        new THREE.PlaneGeometry(7.0, 1.4),
        new THREE.MeshBasicMaterial({ map: bannerTex, side: THREE.DoubleSide })
      );

      const topStandY = numTiers * tierHeight + 1.6;
      if (axis === 'x') {
        hangingBanner.position.set(sign * (startDist + numTiers * tierWidth * 0.6), topStandY, 0);
        hangingBanner.rotation.y = (sign === -1) ? Math.PI / 2 : -Math.PI / 2;
      } else {
        hangingBanner.position.set(0, topStandY, sign * (startDist + numTiers * tierWidth * 0.6));
        hangingBanner.rotation.y = (sign === -1) ? 0 : Math.PI;
      }
      group.add(hangingBanner);

      this.gymGroup.add(group);
    };

    // 4 SETORES DA ARENA (360° TOTAL) COM O ESTILO DENSE DO EA FC E FAIXAS DAS FOTOS
    createGrandstand('x', -1, 7.8, 25.0, 'olimpíadas • ¡vamos ate o fim');
    createGrandstand('x', 1, 7.8, 25.0, 'futmesa • adidas fotbol');
    createGrandstand('z', -1, 13.5, 22.0, 'EA SPORTS FC 27 • FUTMESA CHAMPIONS');
    createGrandstand('z', 1, 13.5, 22.0, 'TORCIDA BRASIL • #LUCAS10');
  }

  // --- CENÁRIO PRAIA DE COPACABANA (DIA ENSOLARADO NO RIO, SEM TORCIDA) ---
  buildBeachArena() {
    // 1. Cúpula do Céu Tropical Ensolarado
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 512;
    skyCanvas.height = 256;
    const sCtx = skyCanvas.getContext('2d');
    const skyGrad = sCtx.createLinearGradient(0, 0, 0, 256);
    skyGrad.addColorStop(0.0, '#0369a1');
    skyGrad.addColorStop(0.35, '#0ea5e9');
    skyGrad.addColorStop(0.55, '#bae6fd');
    skyGrad.addColorStop(1.0, '#fde68a');
    sCtx.fillStyle = skyGrad;
    sCtx.fillRect(0, 0, 512, 256);

    // Nuvens brancas leves no céu
    sCtx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    [[70, 86, 36, 12], [190, 72, 48, 14], [340, 92, 42, 13], [440, 76, 32, 11]].forEach(([cx, cy, rx, ry]) => {
      sCtx.beginPath();
      sCtx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      sCtx.ellipse(cx - rx * 0.45, cy + 4, rx * 0.55, ry * 0.8, 0, 0, Math.PI * 2);
      sCtx.ellipse(cx + rx * 0.45, cy + 4, rx * 0.5, ry * 0.75, 0, 0, Math.PI * 2);
      sCtx.fill();
    });

    const skyTex = new THREE.CanvasTexture(skyCanvas);
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(115, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.beachGroup.add(skyDome);

    // Sol brilhante no céu
    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, fog: false })
    );
    sunDisc.position.set(34, 38, -68);
    this.beachGroup.add(sunDisc);

    const sunHalo = new THREE.Mesh(
      new THREE.SphereGeometry(7.2, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.25, fog: false })
    );
    sunHalo.position.copy(sunDisc.position);
    this.beachGroup.add(sunHalo);

    // 2. Areia Dourada de Copacabana
    const sandCanvas = document.createElement('canvas');
    sandCanvas.width = 512;
    sandCanvas.height = 512;
    const sandCtx = sandCanvas.getContext('2d');
    sandCtx.fillStyle = '#e7c98a';
    sandCtx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6500; i++) {
      const sx = (i * 73) % 512;
      const sy = (i * 139) % 512;
      sandCtx.fillStyle = (i % 2 === 0) ? 'rgba(180, 132, 62, 0.22)' : 'rgba(255, 244, 214, 0.24)';
      sandCtx.fillRect(sx, sy, 2, 2);
    }
    const sandTex = new THREE.CanvasTexture(sandCanvas);
    sandTex.wrapS = THREE.RepeatWrapping;
    sandTex.wrapT = THREE.RepeatWrapping;
    sandTex.repeat.set(34, 34);

    const sandGround = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.94, metalness: 0.0 })
    );
    sandGround.rotation.x = -Math.PI / 2;
    sandGround.receiveShadow = true;
    this.beachGroup.add(sandGround);

    // Fitas azuis e brancas da quadra na areia (mesmas dimensões do Ginásio)
    const tapeBlueMat = new THREE.MeshBasicMaterial({ color: 0x0284c7 });
    const tapeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const createSandTape = (w, h, x, z, mat = tapeBlueMat) => {
      const tape = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      tape.rotation.x = -Math.PI / 2;
      tape.position.set(x, 0.008, z);
      this.beachGroup.add(tape);
    };
    createSandTape(13.2, 0.11, 0, -11.0);
    createSandTape(13.2, 0.11, 0, 11.0);
    createSandTape(0.11, 22.0, -6.6, 0);
    createSandTape(0.11, 22.0, 6.6, 0);
    createSandTape(13.2, 0.06, 0, 0, tapeWhiteMat);

    // Estacas/marcadores de canto na areia
    const cornerMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });
    [[-6.6, -11.0], [6.6, -11.0], [-6.6, 11.0], [6.6, 11.0]].forEach(([cx, cz]) => {
      const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.18, 8), cornerMat);
      stake.position.set(cx, 0.09, cz);
      this.beachGroup.add(stake);
    });

    // 3. Mar Azul-Turquesa e Ondas Animadas (lado -X)
    const wetSand = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 240),
      new THREE.MeshStandardMaterial({ color: 0xb9935a, roughness: 0.38, metalness: 0.08 })
    );
    wetSand.rotation.x = -Math.PI / 2;
    wetSand.position.set(-16.2, 0.004, 0);
    wetSand.receiveShadow = true;
    this.beachGroup.add(wetSand);

    const oceanCanvas = document.createElement('canvas');
    oceanCanvas.width = 512;
    oceanCanvas.height = 512;
    const oCtx = oceanCanvas.getContext('2d');
    const oGrad = oCtx.createLinearGradient(0, 0, 512, 0);
    oGrad.addColorStop(0.0, '#0369a1');
    oGrad.addColorStop(0.55, '#0284c7');
    oGrad.addColorStop(0.85, '#06b6d4');
    oGrad.addColorStop(1.0, '#38bdf8');
    oCtx.fillStyle = oGrad;
    oCtx.fillRect(0, 0, 512, 512);
    oCtx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    for (let wy = 0; wy < 512; wy += 24) {
      for (let wx = 0; wx < 512; wx += 48) {
        oCtx.fillRect((wx + (wy % 48)) % 512, wy, 26, 3);
      }
    }
    this.oceanTex = new THREE.CanvasTexture(oceanCanvas);
    this.oceanTex.wrapS = THREE.RepeatWrapping;
    this.oceanTex.wrapT = THREE.RepeatWrapping;
    this.oceanTex.repeat.set(3, 12);

    const oceanMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(140, 240),
      new THREE.MeshStandardMaterial({ map: this.oceanTex, roughness: 0.18, metalness: 0.25 })
    );
    oceanMesh.rotation.x = -Math.PI / 2;
    oceanMesh.position.set(-87.0, 0.012, 0);
    this.beachGroup.add(oceanMesh);

    // Espuma na beira d'água + ondas deslizando até a areia
    this.beachAnimatedWaves = [];
    for (let w = 0; w < 3; w++) {
      const foam = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1 + w * 0.35, 230),
        new THREE.MeshBasicMaterial({ color: 0xf0f9ff, transparent: true, opacity: 0.72 })
      );
      foam.rotation.x = -Math.PI / 2;
      foam.position.set(-18.0 - w * 2.8, 0.018 + w * 0.002, 0);
      foam.userData = { baseX: foam.position.x, phase: w * 2.1 };
      this.beachGroup.add(foam);
      this.beachAnimatedWaves.push(foam);
    }

    // 4. Calçadão de Copacabana (Mosaico Português Preto e Branco, lado +X)
    const cobaCanvas = document.createElement('canvas');
    cobaCanvas.width = 256;
    cobaCanvas.height = 256;
    const cCtx = cobaCanvas.getContext('2d');
    cCtx.fillStyle = '#f1f5f9';
    cCtx.fillRect(0, 0, 256, 256);
    cCtx.strokeStyle = '#0f172a';
    cCtx.lineWidth = 22;
    for (let row = 0; row < 256; row += 64) {
      cCtx.beginPath();
      for (let x = 0; x <= 256; x += 8) {
        const y = row + 32 + Math.sin((x / 256) * Math.PI * 2) * 20;
        if (x === 0) cCtx.moveTo(x, y);
        else cCtx.lineTo(x, y);
      }
      cCtx.stroke();
    }
    const cobaTex = new THREE.CanvasTexture(cobaCanvas);
    cobaTex.wrapS = THREE.RepeatWrapping;
    cobaTex.wrapT = THREE.RepeatWrapping;
    cobaTex.repeat.set(2, 26);

    const boardwalk = new THREE.Mesh(
      new THREE.BoxGeometry(9.0, 0.16, 140),
      new THREE.MeshStandardMaterial({ map: cobaTex, roughness: 0.78 })
    );
    boardwalk.position.set(19.5, 0.08, 0);
    boardwalk.receiveShadow = true;
    this.beachGroup.add(boardwalk);

    // Meio-fio entre areia e calçadão + postes da orla
    const curb = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.22, 140),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.7 })
    );
    curb.position.set(15.0, 0.11, 0);
    this.beachGroup.add(curb);

    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 });
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
    [-20, -6, 8, 22].forEach(lz => {
      const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 4.5, 8), poleMat);
      lampPost.position.set(15.7, 2.25, lz);
      lampPost.castShadow = true;
      this.beachGroup.add(lampPost);

      const lampHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), lampMat);
      lampHead.position.set(15.5, 4.55, lz);
      this.beachGroup.add(lampHead);
    });

    // 5. Coqueiros Tropicais (fora da área jogável)
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78553a, roughness: 0.9 });
    const frondMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.65, side: THREE.DoubleSide });
    const coconutMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.8 });

    const createPalmTree = (x, z, scale = 1, leanAngle = 0.14) => {
      const palm = new THREE.Group();
      palm.position.set(x, 0, z);

      let curY = 0;
      let curX = 0;
      const segs = 6;
      for (let s = 0; s < segs; s++) {
        const segH = 0.95 * scale;
        const rBot = (0.20 - s * 0.018) * scale;
        const rTop = (0.18 - s * 0.018) * scale;
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, segH, 8), trunkMat);
        seg.position.set(curX, curY + segH * 0.5, 0);
        seg.rotation.z = -leanAngle * (s + 1) * 0.28;
        seg.castShadow = true;
        palm.add(seg);
        curY += segH * 0.94;
        curX += Math.sin(leanAngle * (s + 1) * 0.28) * segH * 0.55;
      }

      const crown = new THREE.Group();
      crown.position.set(curX, curY, 0);

      for (let c = 0; c < 3; c++) {
        const coco = new THREE.Mesh(new THREE.SphereGeometry(0.16 * scale, 8, 8), coconutMat);
        const ang = (c / 3) * Math.PI * 2;
        coco.position.set(Math.cos(ang) * 0.18 * scale, -0.08 * scale, Math.sin(ang) * 0.18 * scale);
        crown.add(coco);
      }

      for (let f = 0; f < 7; f++) {
        const frondGroup = new THREE.Group();
        frondGroup.rotation.y = (f / 7) * Math.PI * 2;
        const frond = new THREE.Mesh(new THREE.ConeGeometry(0.42 * scale, 2.5 * scale, 5), frondMat);
        frond.scale.set(1, 1, 0.12);
        frond.rotation.z = -Math.PI / 2.7;
        frond.position.set(1.05 * scale, 0.1 * scale, 0);
        frond.castShadow = true;
        frondGroup.add(frond);
        crown.add(frondGroup);
      }

      palm.add(crown);
      palm.rotation.y = (x + z) * 0.7;
      this.beachGroup.add(palm);
    };

    [
      [14.2, -16, 1.08, 0.16],
      [14.2, -4, 0.96, 0.12],
      [14.2, 8, 1.12, 0.15],
      [14.2, 20, 1.0, 0.13],
      [-12.5, -18, 1.05, 0.18],
      [-12.5, 18, 1.0, 0.14]
    ].forEach(([px, pz, sc, lean]) => createPalmTree(px, pz, sc, lean));

    // 6. Guarda-sóis Coloridos e Cadeiras de Praia (sem pessoas/torcida)
    const woodMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.7 });
    const chairFabricMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 });

    const createBeachUmbrella = (x, z, colorHex, rotY = 0) => {
      const uGroup = new THREE.Group();
      uGroup.position.set(x, 0, z);
      uGroup.rotation.y = rotY;

      const uCanvas = document.createElement('canvas');
      uCanvas.width = 256;
      uCanvas.height = 64;
      const uCtx = uCanvas.getContext('2d');
      for (let i = 0; i < 8; i++) {
        uCtx.fillStyle = (i % 2 === 0) ? colorHex : '#ffffff';
        uCtx.fillRect(i * 32, 0, 32, 64);
      }

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.35, 8), woodMat);
      pole.position.y = 1.17;
      pole.castShadow = true;
      uGroup.add(pole);

      const canopy = new THREE.Mesh(
        new THREE.ConeGeometry(1.45, 0.48, 8, 1, true),
        new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(uCanvas), side: THREE.DoubleSide, roughness: 0.65 })
      );
      canopy.position.y = 2.28;
      canopy.rotation.z = 0.08;
      canopy.castShadow = true;
      uGroup.add(canopy);

      // Cadeira de praia reclinada vazia ao lado do guarda-sol
      const chair = new THREE.Group();
      chair.position.set(0.65, 0, 0.15);
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.05, 0.85), chairFabricMat);
      seat.position.set(0, 0.28, 0);
      chair.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.65, 0.05), chairFabricMat);
      back.position.set(0, 0.52, -0.45);
      back.rotation.x = -0.35;
      chair.add(back);
      uGroup.add(chair);

      this.beachGroup.add(uGroup);
    };

    createBeachUmbrella(-11.2, -10.5, '#ef4444', 0.4);
    createBeachUmbrella(-11.4, 3.5, '#0284c7', 0.2);
    createBeachUmbrella(-11.0, 14.5, '#eab308', -0.3);
    createBeachUmbrella(10.8, -11.0, '#16a34a', -2.6);
    createBeachUmbrella(11.0, 12.5, '#f97316', -2.9);

    // 7. Pessoas Caminhando em Volta do Campo e no Calçadão
    const walkerStyles = [
      { skin: 0xf5d0b0, shirt: 0xffffff, shorts: 0x0284c7, hair: 0x1f1a17, hasCap: true, capColor: 0x0f172a },
      { skin: 0xdfab7b, shirt: 0xfacc15, shorts: 0x1e3a8a, hair: 0x141110, hasCap: false },
      { skin: 0xc68655, shirt: 0xf97316, shorts: 0x0f172a, hair: 0x2b1d14, hasCap: false },
      { skin: 0x8d5534, shirt: 0x38bdf8, shorts: 0xf8fafc, hair: 0x0f172a, hasCap: true, capColor: 0xe11d48 },
      { skin: 0xf6d3b3, shirt: 0x22c55e, shorts: 0x334155, hair: 0x6b4423, hasCap: false },
      { skin: 0xbe7e4e, shirt: 0xf43f5e, shorts: 0x1e293b, hair: 0x17120e, hasCap: false }
    ];

    const createBeachWalker = (style, waypoints, startSegment, progress, speed) => {
      const wGroup = new THREE.Group();
      const skinMat = new THREE.MeshStandardMaterial({ color: style.skin, roughness: 0.72 });
      const shirtMat = new THREE.MeshStandardMaterial({ color: style.shirt, roughness: 0.7 });
      const shortsMat = new THREE.MeshStandardMaterial({ color: style.shorts, roughness: 0.75 });
      const hairMat = new THREE.MeshStandardMaterial({ color: style.hair, roughness: 0.9 });

      // Tronco + cabeça
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.50, 10), shirtMat);
      torso.scale.set(1.1, 1, 0.72);
      torso.position.y = 1.15;
      torso.castShadow = true;
      wGroup.add(torso);

      const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 10), shortsMat);
      pelvis.scale.set(1.08, 1, 0.72);
      pelvis.position.y = 0.88;
      wGroup.add(pelvis);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 12), skinMat);
      head.position.y = 1.54;
      head.castShadow = true;
      wGroup.add(head);

      const hair = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
        style.hasCap ? new THREE.MeshStandardMaterial({ color: style.capColor }) : hairMat
      );
      hair.position.y = 1.56;
      wGroup.add(hair);

      if (style.hasCap) {
        const visor = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.02, 0.10),
          new THREE.MeshStandardMaterial({ color: style.capColor })
        );
        visor.position.set(0, 1.57, 0.12);
        wGroup.add(visor);
      }

      // Braços articulados
      const armGeo = new THREE.CylinderGeometry(0.044, 0.036, 0.48, 8);
      const leftArm = new THREE.Group();
      leftArm.position.set(0.22, 1.36, 0);
      const armMeshL = new THREE.Mesh(armGeo, skinMat);
      armMeshL.position.y = -0.22;
      armMeshL.castShadow = true;
      leftArm.add(armMeshL);
      wGroup.add(leftArm);

      const rightArm = new THREE.Group();
      rightArm.position.set(-0.22, 1.36, 0);
      const armMeshR = new THREE.Mesh(armGeo, skinMat);
      armMeshR.position.y = -0.22;
      armMeshR.castShadow = true;
      rightArm.add(armMeshR);
      wGroup.add(rightArm);

      // Pernas articuladas
      const leftLeg = new THREE.Group();
      leftLeg.position.set(0.10, 0.84, 0);
      const legShortL = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.088, 0.24, 8), shortsMat);
      legShortL.position.y = -0.10;
      leftLeg.add(legShortL);
      const legSkinL = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.044, 0.58, 8), skinMat);
      legSkinL.position.y = -0.50;
      legSkinL.castShadow = true;
      leftLeg.add(legSkinL);
      const footL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.17), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
      footL.position.set(0, -0.82, 0.04);
      leftLeg.add(footL);
      wGroup.add(leftLeg);

      const rightLeg = new THREE.Group();
      rightLeg.position.set(-0.10, 0.84, 0);
      const legShortR = legShortL.clone();
      rightLeg.add(legShortR);
      const legSkinR = legSkinL.clone();
      rightLeg.add(legSkinR);
      const footR = footL.clone();
      rightLeg.add(footR);
      wGroup.add(rightLeg);

      const pA = waypoints[startSegment];
      const pB = waypoints[(startSegment + 1) % waypoints.length];
      wGroup.position.set(
        pA.x + (pB.x - pA.x) * progress,
        pA.y || 0,
        pA.z + (pB.z - pA.z) * progress
      );
      wGroup.rotation.y = Math.atan2(pB.x - pA.x, pB.z - pA.z);

      wGroup.userData = {
        waypoints,
        segIndex: startSegment,
        progress,
        speed,
        walkCycle: Math.random() * Math.PI * 2,
        leftLeg,
        rightLeg,
        leftArm,
        rightArm
      };

      this.beachGroup.add(wGroup);
      this.beachWalkers.push(wGroup);
    };

    // Circuito na areia ao redor do campo (fora das fitas da quadra e longe dos guarda-sóis)
    const courtLoopCW = [
      { x: -8.8, y: 0, z: -13.2 },
      { x: 8.8, y: 0, z: -13.2 },
      { x: 8.8, y: 0, z: 13.2 },
      { x: -8.8, y: 0, z: 13.2 }
    ];
    const courtLoopCCW = [...courtLoopCW].reverse();

    // Circuito no calçadão de Copacabana
    const boardwalkLoop = [
      { x: 17.4, y: 0.16, z: -32 },
      { x: 17.4, y: 0.16, z: 32 },
      { x: 20.8, y: 0.16, z: 32 },
      { x: 20.8, y: 0.16, z: -32 }
    ];

    this.beachWalkers = [];
    for (let i = 0; i < 8; i++) {
      const useCW = (i % 2 === 0);
      createBeachWalker(
        walkerStyles[i % walkerStyles.length],
        useCW ? courtLoopCW : courtLoopCCW,
        i % 4,
        (i * 0.37) % 1,
        1.15 + (i % 3) * 0.18
      );
    }
    for (let j = 0; j < 6; j++) {
      createBeachWalker(
        walkerStyles[(j + 2) % walkerStyles.length],
        boardwalkLoop,
        j % 4,
        (j * 0.29) % 1,
        1.25 + (j % 3) * 0.16
      );
    }

    // 8. Quiosque de Praia (Piaçava / Estilo Quiosque 31) no fundo da arena
    this.buildBeachKiosk();
  }

  buildBeachKiosk() {
    const kiosk = new THREE.Group();
    kiosk.position.set(1.5, 0, -20.5);
    kiosk.rotation.y = -0.10;

    // 1. Piso de concreto, grama e meio-fio branco ao redor do quiosque
    const padMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
    const pad = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.12, 6.0), padMat);
    pad.position.set(0, 0.06, 0);
    pad.receiveShadow = true;
    kiosk.add(pad);

    const grassMat = new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.92 });
    const grassStrip = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.10, 1.3), grassMat);
    grassStrip.position.set(-0.4, 0.05, 3.55);
    grassStrip.receiveShadow = true;
    kiosk.add(grassStrip);

    const whiteCurbMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.7 });
    const frontCurb = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.16, 0.24), whiteCurbMat);
    frontCurb.position.set(-0.4, 0.08, 4.25);
    frontCurb.receiveShadow = true;
    kiosk.add(frontCurb);

    // 2. Pilares escuros de sustentação
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.85 });
    const pillarPositions = [
      [-3.2, -2.3], [0, -2.3], [3.2, -2.3],
      [-3.2, 2.3], [3.2, 2.3],
      [-3.2, 0], [3.2, 0]
    ];
    pillarPositions.forEach(([px, pz]) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.45, 0.28), pillarMat);
      pillar.position.set(px, 1.28, pz);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      kiosk.add(pillar);
    });

    // Vigas superiores da estrutura
    const beamF = new THREE.Mesh(new THREE.BoxGeometry(6.7, 0.18, 0.22), pillarMat);
    beamF.position.set(0, 2.46, 2.3);
    kiosk.add(beamF);
    const beamB = beamF.clone();
    beamB.position.z = -2.3;
    kiosk.add(beamB);

    // 3. Textura procedural de Piaçava / Sapê para o telhado piramidal
    const thatchCanvas = document.createElement('canvas');
    thatchCanvas.width = 512;
    thatchCanvas.height = 512;
    const tCtx = thatchCanvas.getContext('2d');
    tCtx.fillStyle = '#8b6542';
    tCtx.fillRect(0, 0, 512, 512);

    // Camadas horizontais de palha com sombras e fios verticais
    for (let row = 0; row < 512; row += 16) {
      tCtx.fillStyle = 'rgba(42, 26, 14, 0.35)';
      tCtx.fillRect(0, row + 13, 512, 3);
      for (let col = 0; col < 512; col += 3) {
        const shade = ((col * 37 + row * 19) % 40) - 20;
        const r = Math.min(255, Math.max(0, 152 + shade));
        const g = Math.min(255, Math.max(0, 114 + Math.floor(shade * 0.8)));
        const b = Math.min(255, Math.max(0, 72 + Math.floor(shade * 0.6)));
        tCtx.fillStyle = `rgb(${r},${g},${b})`;
        tCtx.fillRect(col, row, 2, 14);
      }
    }
    const thatchTex = new THREE.CanvasTexture(thatchCanvas);
    thatchTex.wrapS = THREE.RepeatWrapping;
    thatchTex.wrapT = THREE.RepeatWrapping;
    thatchTex.repeat.set(4, 3);

    const roofMat = new THREE.MeshStandardMaterial({
      map: thatchTex,
      roughness: 0.95,
      metalness: 0.0
    });

    // Telhado piramidal grande (4 águas)
    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.65, 2.85, 4), roofMat);
    roof.position.set(0, 3.92, 0);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.18, 1.0, 0.94);
    roof.castShadow = true;
    roof.receiveShadow = true;
    kiosk.add(roof);

    // Cumeeira no topo do telhado
    const ridgeCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.28, 0.35, 8),
      new THREE.MeshStandardMaterial({ color: 0x5c4028, roughness: 0.95 })
    );
    ridgeCap.position.set(0, 5.32, 0);
    kiosk.add(ridgeCap);

    // 4. Franja de Piaçava pendurada na borda do telhado (beiral)
    const fringeCanvas = document.createElement('canvas');
    fringeCanvas.width = 512;
    fringeCanvas.height = 128;
    const fCtx = fringeCanvas.getContext('2d');
    fCtx.clearRect(0, 0, 512, 128);
    for (let x = 0; x < 512; x += 3) {
      const len = 76 + ((x * 29) % 48);
      const tone = ((x * 13) % 36) - 18;
      fCtx.fillStyle = `rgb(${168 + tone}, ${134 + tone}, ${88 + Math.floor(tone * 0.7)})`;
      fCtx.fillRect(x, 0, 2, len);
    }
    const fringeTex = new THREE.CanvasTexture(fringeCanvas);
    fringeTex.wrapS = THREE.RepeatWrapping;
    fringeTex.repeat.set(3, 1);

    const fringeMat = new THREE.MeshStandardMaterial({
      map: fringeTex,
      alphaTest: 0.35,
      transparent: true,
      side: THREE.DoubleSide,
      roughness: 0.95
    });

    const eaveX = 4.68;
    const eaveZ = 3.74;
    const fringeY = 2.28;
    [
      { w: eaveX * 2, x: 0, z: eaveZ, ry: 0 },
      { w: eaveX * 2, x: 0, z: -eaveZ, ry: Math.PI },
      { w: eaveZ * 2, x: eaveX, z: 0, ry: Math.PI / 2 },
      { w: eaveZ * 2, x: -eaveX, z: 0, ry: -Math.PI / 2 }
    ].forEach(({ w, x, z, ry }) => {
      const fringe = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.56), fringeMat);
      fringe.position.set(x, fringeY, z);
      fringe.rotation.y = ry;
      kiosk.add(fringe);
    });

    // 5. Interior do Quiosque: Balcão, Sofás/Poltronas com almofadas laranja e Vasos
    const woodBarMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.8 });
    const barCounter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.05, 0.75), woodBarMat);
    barCounter.position.set(0, 0.62, -1.55);
    barCounter.castShadow = true;
    kiosk.add(barCounter);

    // Luz quente interna sob o telhado
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    [-1.4, 1.4].forEach(bx => {
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 8), bulbMat);
      lamp.position.set(bx, 2.38, -0.4);
      kiosk.add(lamp);
    });

    // Poltronas / sofás de vime com almofadas laranja (como na foto)
    const wickerMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.88 });
    const cushionMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.8 });
    const createLoungeSeat = (sx, sz, rotY, width = 1.55) => {
      const seatGroup = new THREE.Group();
      seatGroup.position.set(sx, 0.12, sz);
      seatGroup.rotation.y = rotY;

      const base = new THREE.Mesh(new THREE.BoxGeometry(width, 0.34, 0.78), wickerMat);
      base.position.y = 0.17;
      base.castShadow = true;
      seatGroup.add(base);

      const back = new THREE.Mesh(new THREE.BoxGeometry(width, 0.52, 0.14), wickerMat);
      back.position.set(0, 0.54, -0.32);
      seatGroup.add(back);

      const cushion = new THREE.Mesh(new THREE.BoxGeometry(width - 0.10, 0.14, 0.64), cushionMat);
      cushion.position.set(0, 0.40, 0.04);
      seatGroup.add(cushion);

      const backCushion = new THREE.Mesh(new THREE.BoxGeometry(width - 0.12, 0.36, 0.14), cushionMat);
      backCushion.position.set(0, 0.54, -0.20);
      seatGroup.add(backCushion);

      kiosk.add(seatGroup);
    };

    createLoungeSeat(-1.65, 1.15, 0.25, 1.9);
    createLoungeSeat(1.65, 1.15, -0.25, 1.5);
    createLoungeSeat(0, 0.15, 0, 1.4);

    // Mesinhas baixas de centro
    const coffeeTable = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.38, 0.60), woodBarMat);
    coffeeTable.position.set(-0.2, 0.31, 1.25);
    kiosk.add(coffeeTable);

    // Vasos brancos com plantas tropicais na frente dos pilares
    const planterMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75 });
    const plantLeafMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.75 });
    [[-2.85, 2.35], [0.45, 2.35], [2.85, 2.35]].forEach(([vx, vz]) => {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.44, 10), planterMat);
      pot.position.set(vx, 0.34, vz);
      pot.castShadow = true;
      kiosk.add(pot);

      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), plantLeafMat);
      bush.position.set(vx, 0.66, vz);
      bush.castShadow = true;
      kiosk.add(bush);
    });

    // 6. Estrutura de Madeira Rústica "31" e Cardápio à esquerda do quiosque
    const signFrame = new THREE.Group();
    signFrame.position.set(-5.35, 0, 1.75);
    signFrame.rotation.y = 0.22;

    const rusticWoodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 });
    [-0.65, 0.65].forEach(px => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.4, 8), rusticWoodMat);
      post.position.set(px, 1.2, 0);
      post.castShadow = true;
      signFrame.add(post);
    });

    const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.55, 8), rusticWoodMat);
    topBar.rotation.z = Math.PI / 2;
    topBar.position.set(0, 2.25, 0);
    signFrame.add(topBar);

    const midBar = topBar.clone();
    midBar.position.y = 1.45;
    signFrame.add(midBar);

    // Placa redonda "31"
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 128;
    signCanvas.height = 128;
    const sCtx = signCanvas.getContext('2d');
    sCtx.fillStyle = '#3e2412';
    sCtx.beginPath();
    sCtx.arc(64, 64, 62, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.strokeStyle = '#d6d3d1';
    sCtx.lineWidth = 4;
    sCtx.stroke();
    sCtx.fillStyle = '#ffffff';
    sCtx.font = 'bold 58px Arial';
    sCtx.textAlign = 'center';
    sCtx.textBaseline = 'middle';
    sCtx.fillText('31', 64, 66);

    const signDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.06, 18),
      new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(signCanvas), roughness: 0.7 })
    );
    signDisc.rotation.x = Math.PI / 2;
    signDisc.position.set(0, 1.86, 0);
    signFrame.add(signDisc);

    // Boia decorativa abaixo da placa
    const lifebuoy = new THREE.Mesh(
      new THREE.TorusGeometry(0.20, 0.06, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 })
    );
    lifebuoy.position.set(0, 0.95, 0.04);
    signFrame.add(lifebuoy);

    // Totem de cardápio ao lado
    const menuPost = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.15, 8), rusticWoodMat);
    menuPost.position.set(1.25, 0.58, 0.55);
    signFrame.add(menuPost);

    const menuBoard = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.05, 0.40), rusticWoodMat);
    menuBoard.position.set(1.25, 1.16, 0.55);
    menuBoard.rotation.x = 0.35;
    signFrame.add(menuBoard);

    kiosk.add(signFrame);
    this.beachGroup.add(kiosk);
  }

  updateBeach(dt, time) {
    if (this.oceanTex) {
      this.oceanTex.offset.y = (time * 0.035) % 1;
      this.oceanTex.offset.x = Math.sin(time * 0.4) * 0.04;
    }
    for (let i = 0; i < this.beachAnimatedWaves.length; i++) {
      const wave = this.beachAnimatedWaves[i];
      const cycle = Math.sin(time * 1.15 + wave.userData.phase);
      wave.position.x = wave.userData.baseX + cycle * 0.85;
      wave.material.opacity = 0.35 + (cycle + 1) * 0.24;
    }

    // Movimento contínuo das pessoas caminhando em volta do campo e no calçadão
    for (let i = 0; i < this.beachWalkers.length; i++) {
      const walker = this.beachWalkers[i];
      const u = walker.userData;
      const pts = u.waypoints;
      const a = pts[u.segIndex];
      const b = pts[(u.segIndex + 1) % pts.length];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const segLen = Math.hypot(dx, dz) || 1;

      u.progress += (u.speed * dt) / segLen;
      while (u.progress >= 1) {
        u.progress -= 1;
        u.segIndex = (u.segIndex + 1) % pts.length;
      }

      const curA = pts[u.segIndex];
      const curB = pts[(u.segIndex + 1) % pts.length];
      const curDx = curB.x - curA.x;
      const curDz = curB.z - curA.z;

      walker.position.set(
        curA.x + curDx * u.progress,
        curA.y || 0,
        curA.z + curDz * u.progress
      );

      // Rotação suave nas esquinas sem travamentos
      const targetYaw = Math.atan2(curDx, curDz);
      let angleDiff = targetYaw - walker.rotation.y;
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      walker.rotation.y += angleDiff * Math.min(1, dt * 8);

      u.walkCycle += dt * (u.speed * 5.8);
      const swing = Math.sin(u.walkCycle) * 0.45;
      u.leftLeg.rotation.x = swing;
      u.rightLeg.rotation.x = -swing;
      u.leftArm.rotation.x = -swing * 0.7;
      u.rightArm.rotation.x = swing * 0.7;
    }
  }

  buildBackyardArena() {
    // 1. Céu azul ensolarado com nuvens brancas fofas (inspirado na foto do quintal)
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 512;
    skyCanvas.height = 256;
    const sCtx = skyCanvas.getContext('2d');
    const skyGrad = sCtx.createLinearGradient(0, 0, 0, 256);
    skyGrad.addColorStop(0.0, '#1d4ed8');
    skyGrad.addColorStop(0.38, '#3b82f6');
    skyGrad.addColorStop(0.68, '#93c5fd');
    skyGrad.addColorStop(1.0, '#e0f2fe');
    sCtx.fillStyle = skyGrad;
    sCtx.fillRect(0, 0, 512, 256);

    sCtx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    [[60, 74, 42, 15], [165, 58, 52, 18], [285, 82, 46, 15], [405, 64, 54, 17], [485, 88, 34, 12]].forEach(([cx, cy, rx, ry]) => {
      sCtx.beginPath();
      sCtx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      sCtx.ellipse(cx - rx * 0.48, cy + 5, rx * 0.6, ry * 0.85, 0, 0, Math.PI * 2);
      sCtx.ellipse(cx + rx * 0.48, cy + 5, rx * 0.55, ry * 0.8, 0, 0, Math.PI * 2);
      sCtx.fill();
    });

    const skyTex = new THREE.CanvasTexture(skyCanvas);
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(115, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.backyardGroup.add(skyDome);

    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(3.6, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xfef9c3, fog: false })
    );
    sunDisc.position.set(-28, 42, -62);
    this.backyardGroup.add(sunDisc);

    // 2. Gramado Verde Natural do Quintal
    const grassCanvas = document.createElement('canvas');
    grassCanvas.width = 512;
    grassCanvas.height = 512;
    const gCtx = grassCanvas.getContext('2d');
    gCtx.fillStyle = '#4e9128';
    gCtx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) {
      const gx = (i * 97) % 512;
      const gy = (i * 151) % 512;
      gCtx.fillStyle = (i % 3 === 0)
        ? 'rgba(110, 178, 52, 0.28)'
        : (i % 3 === 1 ? 'rgba(54, 112, 24, 0.28)' : 'rgba(148, 206, 78, 0.2)');
      gCtx.fillRect(gx, gy, 2, 4);
    }
    const grassTex = new THREE.CanvasTexture(grassCanvas);
    grassTex.wrapS = THREE.RepeatWrapping;
    grassTex.wrapT = THREE.RepeatWrapping;
    grassTex.repeat.set(32, 32);

    const lawn = new THREE.Mesh(
      new THREE.PlaneGeometry(220, 220),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.92, metalness: 0.0 })
    );
    lawn.rotation.x = -Math.PI / 2;
    lawn.receiveShadow = true;
    this.backyardGroup.add(lawn);

    // Linhas discretas da área de jogo no gramado
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.72 });
    const addLawnLine = (w, h, x, z) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), lineMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.008, z);
      this.backyardGroup.add(m);
    };
    addLawnLine(13.2, 0.09, 0, -11.0);
    addLawnLine(13.2, 0.09, 0, 11.0);
    addLawnLine(0.09, 22.0, -6.6, 0);
    addLawnLine(0.09, 22.0, 6.6, 0);

    // 3. Caminho de Bloquetes / Pedras Curvo e Pátio Circular ao Fundo
    const paverCanvas = document.createElement('canvas');
    paverCanvas.width = 256;
    paverCanvas.height = 256;
    const pCtx = paverCanvas.getContext('2d');
    pCtx.fillStyle = '#c9b39c';
    pCtx.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 16; row++) {
      for (let col = 0; col < 8; col++) {
        const ox = (row % 2) * 16;
        const px = (col * 32 + ox) % 256;
        const py = row * 16;
        pCtx.fillStyle = ((row + col) % 4 === 0) ? '#b89b82' : (((row + col) % 2 === 0) ? '#d6c3ad' : '#cbb49c');
        pCtx.fillRect(px + 1, py + 1, 30, 14);
      }
    }
    const paverTex = new THREE.CanvasTexture(paverCanvas);
    paverTex.wrapS = THREE.RepeatWrapping;
    paverTex.wrapT = THREE.RepeatWrapping;
    paverTex.repeat.set(3, 3);
    const paverMat = new THREE.MeshStandardMaterial({ map: paverTex, roughness: 0.88 });

    // Sequência de segmentos formando o caminho ao lado da varanda até o fundo
    const pathPoints = [
      [8.6, 13.0], [8.2, 9.5], [7.8, 6.0], [7.5, 2.5], [7.2, -1.0],
      [6.8, -4.5], [6.2, -8.0], [5.0, -11.2], [2.4, -13.0], [-1.2, -13.6], [-4.8, -13.4]
    ];
    for (let i = 0; i < pathPoints.length - 1; i++) {
      const [x1, z1] = pathPoints[i];
      const [x2, z2] = pathPoints[i + 1];
      const len = Math.hypot(x2 - x1, z2 - z1) + 0.45;
      const seg = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.03, len), paverMat);
      seg.position.set((x1 + x2) / 2, 0.015, (z1 + z2) / 2);
      seg.rotation.y = Math.atan2(x2 - x1, z2 - z1);
      seg.receiveShadow = true;
      this.backyardGroup.add(seg);
    }
    const patioCircle = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.35, 0.03, 24), paverMat);
    patioCircle.position.set(-5.6, 0.016, -13.4);
    patioCircle.receiveShadow = true;
    this.backyardGroup.add(patioCircle);

    // 4. Cerca Viva Alta (Tuias / Ciprestes) ao Redor do Quintal
    const hedgeCanvas = document.createElement('canvas');
    hedgeCanvas.width = 256;
    hedgeCanvas.height = 256;
    const hCtx = hedgeCanvas.getContext('2d');
    hCtx.fillStyle = '#1e4d1b';
    hCtx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3600; i++) {
      const hx = (i * 53) % 256;
      const hy = (i * 113) % 256;
      hCtx.fillStyle = (i % 3 === 0) ? '#2f6e24' : ((i % 3 === 1) ? '#143812' : '#438530');
      hCtx.fillRect(hx, hy, 4, 4);
    }
    const hedgeTex = new THREE.CanvasTexture(hedgeCanvas);
    hedgeTex.wrapS = THREE.RepeatWrapping;
    hedgeTex.wrapT = THREE.RepeatWrapping;
    hedgeTex.repeat.set(8, 2);
    const hedgeMat = new THREE.MeshStandardMaterial({ map: hedgeTex, roughness: 0.92 });

    const createHedgeWall = (x, z, w, h, d) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), hedgeMat);
      wall.position.set(x, h / 2, z);
      wall.castShadow = true;
      wall.receiveShadow = true;
      this.backyardGroup.add(wall);
    };
    // Cerca viva esquerda, fundo e fechamento distante
    createHedgeWall(-13.8, 0, 2.2, 4.6, 36);
    createHedgeWall(0, -17.5, 30, 4.4, 2.2);
    createHedgeWall(0, 22.0, 40, 4.2, 2.2);
    createHedgeWall(20.5, 0, 2.2, 4.4, 42);

    // 4b. Muro Marrom em torno da casa e do quintal (com colunas e acabamento superior)
    const wallCanvas = document.createElement('canvas');
    wallCanvas.width = 256;
    wallCanvas.height = 256;
    const wCtx = wallCanvas.getContext('2d');
    wCtx.fillStyle = '#6b4226';
    wCtx.fillRect(0, 0, 256, 256);
    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < 8; c++) {
        const bx = (c * 32 + (r % 2) * 16) % 256;
        const by = r * 16;
        const shades = ['#7c4d2b', '#5e381e', '#6f4427', '#875532'];
        wCtx.fillStyle = shades[(r * 3 + c) % shades.length];
        wCtx.fillRect(bx + 1, by + 1, 30, 14);
      }
    }
    const brownWallTex = new THREE.CanvasTexture(wallCanvas);
    brownWallTex.wrapS = THREE.RepeatWrapping;
    brownWallTex.wrapT = THREE.RepeatWrapping;
    brownWallTex.repeat.set(14, 3);
    const brownWallMat = new THREE.MeshStandardMaterial({ map: brownWallTex, roughness: 0.88 });
    const brownCapMat = new THREE.MeshStandardMaterial({ color: 0x4a2c18, roughness: 0.78 });

    const createBrownWall = (x, z, w, h, d) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), brownWallMat);
      wall.position.set(x, h / 2, z);
      wall.castShadow = true;
      wall.receiveShadow = true;
      this.backyardGroup.add(wall);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, 0.22, d + 0.24), brownCapMat);
      cap.position.set(x, h + 0.11, z);
      this.backyardGroup.add(cap);
    };
    const createWallPillar = (x, z, h = 5.5) => {
      const pillarMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, h, 0.95), brownCapMat);
      pillarMesh.position.set(x, h / 2, z);
      pillarMesh.castShadow = true;
      this.backyardGroup.add(pillarMesh);
      const topCap = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.2, 1.15), brownCapMat);
      topCap.position.set(x, h + 0.1, z);
      this.backyardGroup.add(topCap);
    };

    // Perímetro completo do muro marrom ao redor da propriedade
    createBrownWall(-15.5, 2.2, 0.75, 5.2, 43.2);
    createBrownWall(3.3, -19.2, 38.4, 5.2, 0.75);
    createBrownWall(22.1, 2.2, 0.75, 5.2, 43.2);
    createBrownWall(3.3, 23.6, 38.4, 5.2, 0.75);

    for (let z = -19.2; z <= 23.6; z += 7.1) {
      createWallPillar(-15.5, z);
      createWallPillar(22.1, z);
    }
    for (let x = -8.0; x <= 16.0; x += 7.8) {
      createWallPillar(x, -19.2);
      createWallPillar(x, 23.6);
    }

    // Pinheiros ornamentais e arbustos próximos à cerca viva e ao caminho
    const bushDarkMat = new THREE.MeshStandardMaterial({ color: 0x2d5e24, roughness: 0.9 });
    const bushLightMat = new THREE.MeshStandardMaterial({ color: 0x4b7f35, roughness: 0.88 });
    const createConifer = (x, z, scale = 1) => {
      const g = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry((1.05 - i * 0.22) * scale, (1.6 - i * 0.15) * scale, 10),
          i % 2 === 0 ? bushDarkMat : bushLightMat
        );
        cone.position.y = (0.8 + i * 0.85) * scale;
        cone.castShadow = true;
        g.add(cone);
      }
      g.position.set(x, 0, z);
      this.backyardGroup.add(g);
    };
    createConifer(-2.2, -15.2, 1.15);
    createConifer(4.5, -14.8, 1.0);
    createConifer(-11.4, -9.5, 1.2);
    createConifer(-11.6, 7.5, 0.95);

    [[-11.8, -14.2, 0.9], [-9.2, -15.4, 0.85], [6.4, -12.6, 0.75], [-11.5, 0.5, 0.95], [10.4, 13.8, 0.85]].forEach(([bx, bz, s]) => {
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 1), bushLightMat);
      bush.scale.set(1.2, 0.8, 1.2);
      bush.position.set(bx, s * 0.45, bz);
      bush.castShadow = true;
      this.backyardGroup.add(bush);
    });

    // 5. Varanda e Casa Moderna à Direita (pedras, degraus bege, pilar branco, sacada e mesa de madeira)
    const porchGroup = new THREE.Group();
    const stoneCanvas = document.createElement('canvas');
    stoneCanvas.width = 256;
    stoneCanvas.height = 256;
    const stCtx = stoneCanvas.getContext('2d');
    stCtx.fillStyle = '#a89f91';
    stCtx.fillRect(0, 0, 256, 256);
    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < 6; c++) {
        const sx = (c * 44 + (r % 2) * 20) % 256;
        const sy = r * 16;
        const shades = ['#cfc6b8', '#b7ada0', '#9f9689', '#ded6ca'];
        stCtx.fillStyle = shades[(r * 3 + c) % shades.length];
        stCtx.fillRect(sx + 1, sy + 1, 41, 14);
      }
    }
    const stoneTex = new THREE.CanvasTexture(stoneCanvas);
    stoneTex.wrapS = THREE.RepeatWrapping;
    stoneTex.wrapT = THREE.RepeatWrapping;
    stoneTex.repeat.set(3, 2);
    const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.9 });
    const tileMat = new THREE.MeshStandardMaterial({ color: 0xe8dccb, roughness: 0.65 });
    const whiteWallMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.55 });

    // Degraus de acesso da varanda
    for (let s = 0; s < 3; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 13.6), tileMat);
      step.position.set(9.4 + s * 0.55, 0.09 + s * 0.18, -1.0);
      step.castShadow = true;
      step.receiveShadow = true;
      porchGroup.add(step);
    }

    // Piso principal da varanda
    const porchFloor = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.54, 14.0), tileMat);
    porchFloor.position.set(13.6, 0.27, -1.0);
    porchFloor.receiveShadow = true;
    porchGroup.add(porchFloor);

    // Parede de pedra natural no fundo da varanda
    const stoneWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 4.2, 13.8), stoneMat);
    stoneWall.position.set(16.7, 2.64, -1.0);
    stoneWall.castShadow = true;
    stoneWall.receiveShadow = true;
    porchGroup.add(stoneWall);

    // Pilar branco frontal da varanda
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.8, 0.65), whiteWallMat);
    pillar.position.set(10.8, 2.44, -6.4);
    pillar.castShadow = true;
    porchGroup.add(pillar);

    const pillar2 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.8, 0.65), whiteWallMat);
    pillar2.position.set(10.8, 2.44, 4.6);
    pillar2.castShadow = true;
    porchGroup.add(pillar2);

    // Laje / Teto da varanda + 2º pavimento com guarda-corpo de vidro
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.65, 14.6), whiteWallMat);
    roofSlab.position.set(13.6, 4.55, -1.0);
    roofSlab.castShadow = true;
    porchGroup.add(roofSlab);

    const upperWall = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.8, 13.8), whiteWallMat);
    upperWall.position.set(14.4, 6.25, -1.0);
    porchGroup.add(upperWall);

    const glassRail = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 1.1, 14.2),
      new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.42, roughness: 0.1 })
    );
    glassRail.position.set(10.2, 5.4, -1.0);
    porchGroup.add(glassRail);

    // Floreira de pedra na ponta da varanda
    const planter = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.9, 1.8), stoneMat);
    planter.position.set(10.3, 0.45, -8.5);
    porchGroup.add(planter);
    const planterPlant = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 1), bushLightMat);
    planterPlant.position.set(10.3, 1.05, -8.5);
    porchGroup.add(planterPlant);

    // Mesa e cadeiras de madeira na varanda
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4a24, roughness: 0.72 });
    const cushionMat = new THREE.MeshStandardMaterial({ color: 0x3f7a2d, roughness: 0.85 });
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 2.4), woodMat);
    tableTop.position.set(13.5, 1.32, -1.0);
    porchGroup.add(tableTop);
    [[-0.6, -1.0], [0.6, -1.0], [-0.6, 1.0], [0.6, 1.0]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.76, 0.08), woodMat);
      leg.position.set(13.5 + lx, 0.92, -1.0 + lz);
      porchGroup.add(leg);
    });
    [[12.2, -1.6], [12.2, -0.4], [14.8, -1.6], [14.8, -0.4]].forEach(([cx, cz]) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.55), cushionMat);
      seat.position.set(cx, 1.0, cz);
      porchGroup.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.65, 0.55), woodMat);
      back.position.set(cx + (cx < 13.5 ? -0.25 : 0.25), 1.32, cz);
      porchGroup.add(back);
    });

    this.backyardGroup.add(porchGroup);
  }

  buildAirplaneArena() {
    // 1. Céu de altitude com pôr do sol dourado à direita e azul profundo no alto (igual às fotos)
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 512;
    skyCanvas.height = 256;
    const sCtx = skyCanvas.getContext('2d');
    const skyGrad = sCtx.createLinearGradient(0, 0, 0, 256);
    skyGrad.addColorStop(0.0, '#0c4a6e');
    skyGrad.addColorStop(0.32, '#0284c7');
    skyGrad.addColorStop(0.54, '#38bdf8');
    skyGrad.addColorStop(0.70, '#fde68a');
    skyGrad.addColorStop(0.84, '#fb923c');
    skyGrad.addColorStop(1.0, '#93c5fd');
    sCtx.fillStyle = skyGrad;
    sCtx.fillRect(0, 0, 512, 256);

    // Brilho solar dourado no horizonte direito
    const glow = sCtx.createRadialGradient(395, 165, 8, 395, 165, 110);
    glow.addColorStop(0.0, 'rgba(255, 250, 220, 0.95)');
    glow.addColorStop(0.35, 'rgba(253, 186, 116, 0.55)');
    glow.addColorStop(1.0, 'rgba(253, 186, 116, 0)');
    sCtx.fillStyle = glow;
    sCtx.fillRect(0, 0, 512, 256);

    // Nuvens cirrus esticadas no céu azul
    sCtx.fillStyle = 'rgba(255, 255, 255, 0.48)';
    [[80, 62, 70, 8], [210, 48, 95, 9], [340, 74, 85, 8], [450, 54, 60, 7]].forEach(([cx, cy, rx, ry]) => {
      sCtx.beginPath();
      sCtx.ellipse(cx, cy, rx, ry, -0.08, 0, Math.PI * 2);
      sCtx.fill();
    });

    const skyTex = new THREE.CanvasTexture(skyCanvas);
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(140, 28, 18),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.airplaneGroup.add(skyDome);

    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(5.2, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xfffbeb, fog: false })
    );
    sunDisc.position.set(58, 14, -75);
    this.airplaneGroup.add(sunDisc);

    // 2. Tapete contínuo de nuvens brancas/douradas abaixo do avião
    const cloudFloorCanvas = document.createElement('canvas');
    cloudFloorCanvas.width = 512;
    cloudFloorCanvas.height = 512;
    const cfCtx = cloudFloorCanvas.getContext('2d');
    cfCtx.fillStyle = '#60a5fa';
    cfCtx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 420; i++) {
      const cx = (i * 97) % 512;
      const cy = (i * 151) % 512;
      const rad = 18 + (i % 26);
      const cg = cfCtx.createRadialGradient(cx, cy, 2, cx, cy, rad);
      cg.addColorStop(0.0, i % 5 === 0 ? 'rgba(255, 243, 224, 0.92)' : 'rgba(255, 255, 255, 0.92)');
      cg.addColorStop(0.6, 'rgba(226, 232, 240, 0.55)');
      cg.addColorStop(1.0, 'rgba(147, 197, 253, 0)');
      cfCtx.fillStyle = cg;
      cfCtx.beginPath();
      cfCtx.arc(cx, cy, rad, 0, Math.PI * 2);
      cfCtx.fill();
    }
    this.airplaneSeaTex = new THREE.CanvasTexture(cloudFloorCanvas);
    this.airplaneSeaTex.wrapS = THREE.RepeatWrapping;
    this.airplaneSeaTex.wrapT = THREE.RepeatWrapping;
    this.airplaneSeaTex.repeat.set(4, 5);

    const cloudFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(260, 280),
      new THREE.MeshBasicMaterial({ map: this.airplaneSeaTex })
    );
    cloudFloor.rotation.x = -Math.PI / 2;
    cloudFloor.position.set(0, -18, 0);
    this.airplaneGroup.add(cloudFloor);

    // 3. Bancos de nuvens 3D passando abaixo das asas
    this.airplaneClouds = [];
    const puffWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.95, metalness: 0.0 });
    const puffWarmMat = new THREE.MeshStandardMaterial({ color: 0xffedd5, roughness: 0.95, metalness: 0.0 });
    for (let i = 0; i < 22; i++) {
      const cg = new THREE.Group();
      const mat = i % 3 === 0 ? puffWarmMat : puffWhiteMat;
      for (let p = 0; p < 4; p++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(3.2 + (p % 2) * 1.4, 10, 8), mat);
        puff.scale.set(1.7, 0.52, 1.3);
        puff.position.set((p - 1.5) * 2.8, (p % 2) * 0.4, (p % 3) * 1.2);
        cg.add(puff);
      }
      cg.position.set(
        ((i % 2 === 0 ? -1 : 1) * (12 + (i * 7) % 44)),
        -8.5 - (i % 4) * 2.2,
        -95 + i * 9
      );
      this.airplaneGroup.add(cg);
      this.airplaneClouds.push(cg);
    }

    // 4. Avião Comercial Branco e Vermelho (Bimotor fiel às imagens de referência)
    const plane = new THREE.Group();

    // Textura metálica branca com painéis e rebites no dorso da fuselagem (fiel à 2ª imagem)
    const hullCanvas = document.createElement('canvas');
    hullCanvas.width = 512;
    hullCanvas.height = 512;
    const hCtx = hullCanvas.getContext('2d');
    hCtx.fillStyle = '#f8fafc';
    hCtx.fillRect(0, 0, 512, 512);
    hCtx.strokeStyle = 'rgba(148, 163, 184, 0.42)';
    hCtx.lineWidth = 2;
    for (let x = 0; x <= 512; x += 64) {
      hCtx.beginPath(); hCtx.moveTo(x, 0); hCtx.lineTo(x, 512); hCtx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      hCtx.beginPath(); hCtx.moveTo(0, y); hCtx.lineTo(512, y); hCtx.stroke();
    }
    hCtx.fillStyle = 'rgba(100, 116, 139, 0.35)';
    for (let x = 8; x < 512; x += 16) {
      for (let y = 8; y < 512; y += 64) {
        hCtx.fillRect(x, y + 3, 2, 2);
        hCtx.fillRect(x, y + 57, 2, 2);
      }
    }
    const hullTex = new THREE.CanvasTexture(hullCanvas);
    hullTex.wrapS = THREE.RepeatWrapping;
    hullTex.wrapT = THREE.RepeatWrapping;
    hullTex.repeat.set(3, 5);

    const fuselageMat = new THREE.MeshStandardMaterial({ map: hullTex, color: 0xffffff, roughness: 0.28, metalness: 0.18 });
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.32, metalness: 0.25 });
    const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.55 });
    const redLiveryMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.32, metalness: 0.12 });
    const mountBlackMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.45, metalness: 0.65 });

    // Fuselagem principal curva branca (topo alinhado logo abaixo de y = 0)
    const fuselageBody = new THREE.Mesh(
      new THREE.CylinderGeometry(4.8, 4.8, 34, 32),
      fuselageMat
    );
    fuselageBody.rotation.x = Math.PI / 2;
    fuselageBody.scale.set(1.28, 1.0, 0.92);
    fuselageBody.position.set(0, -4.35, 0);
    fuselageBody.receiveShadow = true;
    plane.add(fuselageBody);

    // Convés/dorso superior integrado com painéis e rebites para movimentação segura dos jogadores
    const upperDeck = new THREE.Mesh(
      new THREE.BoxGeometry(8.6, 0.16, 24.5),
      fuselageMat
    );
    upperDeck.position.set(0, -0.08, 0);
    upperDeck.receiveShadow = true;
    plane.add(upperDeck);

    // Bases metálicas pretas parafusadas no dorso da fuselagem (como na 2ª imagem)
    [-2.1, 2.1].forEach((bx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 3.6), mountBlackMat);
      rail.position.set(bx, 0.04, 0);
      plane.add(rail);
    });

    // Nariz arredondado e Cockpit com janelas angulares (fiel às fotos)
    const noseCone = new THREE.Mesh(
      new THREE.SphereGeometry(4.75, 28, 18),
      fuselageMat
    );
    noseCone.scale.set(1.28, 0.92, 1.85);
    noseCone.position.set(0, -4.35, -17.0);
    plane.add(noseCone);

    // 4 janelas angulares do cockpit no nariz
    [[-1.65, -22.2, 0.36], [-0.58, -22.8, 0.12], [0.58, -22.8, -0.12], [1.65, -22.2, -0.36]].forEach(([wx, wz, ry]) => {
      const cWin = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.72, 0.18), darkTrimMat);
      cWin.position.set(wx, -1.95, wz);
      cWin.rotation.y = ry;
      cWin.rotation.x = -0.32;
      plane.add(cWin);
    });

    // Faixa vermelha diagonal na parte inferior dianteira + porta da aeronave
    [-1, 1].forEach((side) => {
      const redStripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.42, 11.5), redLiveryMat);
      redStripe.position.set(side * 5.95, -4.2, -11.5);
      redStripe.rotation.x = -0.14;
      plane.add(redStripe);

      // Porta dianteira com contorno cinza
      const doorFrame = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 2.3, 1.25),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4 })
      );
      doorFrame.position.set(side * 6.08, -2.5, -12.6);
      plane.add(doorFrame);
    });

    // Fileiras de janelinhas ovais pretas ao longo da fuselagem
    for (let z = -10.5; z <= 13.5; z += 1.15) {
      [-6.05, 6.05].forEach((wx) => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.34), darkTrimMat);
        win.position.set(wx, -2.15, z);
        plane.add(win);
      });
    }

    // Cone traseiro da fuselagem (+Z) com faixa vermelha curva na base da cauda
    const tailCone = new THREE.Mesh(
      new THREE.ConeGeometry(4.7, 13.0, 28),
      fuselageMat
    );
    tailCone.rotation.x = Math.PI / 2;
    tailCone.scale.set(1.28, 1.0, 0.92);
    tailCone.position.set(0, -4.05, 23.5);
    plane.add(tailCone);

    const tailCollarRed = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 4.1, 3.2, 24),
      redLiveryMat
    );
    tailCollarRed.rotation.x = Math.PI / 2;
    tailCollarRed.scale.set(1.26, 1.0, 0.92);
    tailCollarRed.position.set(0, -3.6, 19.6);
    plane.add(tailCollarRed);

    // Leme vertical vermelho vibrante com borda branca frontal (igual às imagens)
    const tailFinShape = new THREE.Shape();
    tailFinShape.moveTo(0, 0);
    tailFinShape.lineTo(7.2, 0);
    tailFinShape.lineTo(9.8, 8.6);
    tailFinShape.lineTo(6.6, 8.6);
    tailFinShape.closePath();
    const tailFin = new THREE.Mesh(
      new THREE.ExtrudeGeometry(tailFinShape, { depth: 0.48, bevelEnabled: false }),
      redLiveryMat
    );
    tailFin.rotation.y = -Math.PI / 2;
    tailFin.position.set(0.24, -1.5, 19.0);
    plane.add(tailFin);

    const tailLeadingWhite = new THREE.Mesh(new THREE.BoxGeometry(0.54, 9.2, 0.75), wingMat);
    tailLeadingWhite.position.set(0, 2.7, 22.3);
    tailLeadingWhite.rotation.x = 0.29;
    plane.add(tailLeadingWhite);

    // Estabilizadores horizontais da cauda
    [-1, 1].forEach((side) => {
      const hStab = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.28, 3.8), wingMat);
      hStab.position.set(side * 5.6, -2.5, 22.8);
      hStab.rotation.y = side * -0.38;
      plane.add(hStab);
    });

    // Asas Principais Enflechadas (Bimotor — 1 grande turbina de cada lado, igual às fotos)
    [-1, 1].forEach((side) => {
      const wingRoot = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.48, 12.2), wingMat);
      wingRoot.position.set(side * 6.8, -1.65, 1.2);
      wingRoot.rotation.z = side * 0.04;
      wingRoot.receiveShadow = true;
      plane.add(wingRoot);

      const outerWing = new THREE.Mesh(new THREE.BoxGeometry(22.0, 0.42, 6.4), wingMat);
      outerWing.position.set(side * 19.2, -1.15, 4.8);
      outerWing.rotation.y = side * -0.42;
      outerWing.rotation.z = side * 0.06;
      plane.add(outerWing);

      // Winglet branco na ponta da asa
      const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.2, 2.0), wingMat);
      winglet.position.set(side * 29.2, 0.3, 9.2);
      winglet.rotation.z = side * -0.22;
      plane.add(winglet);

      // Grande Turbina Bimotor sob a asa (com entrada escura e spinner central)
      const ex = side * 12.2;
      const ey = -2.35;
      const ez = -1.6;

      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.6, 3.2), wingMat);
      pylon.position.set(ex, -1.65, ez + 0.5);
      plane.add(pylon);

      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 1.92, 5.4, 24), fuselageMat);
      nacelle.rotation.x = Math.PI / 2;
      nacelle.position.set(ex, ey, ez);
      plane.add(nacelle);

      const lip = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.2, 12, 24), wingMat);
      lip.position.set(ex, ey, ez - 2.65);
      plane.add(lip);

      const intake = new THREE.Mesh(new THREE.CylinderGeometry(1.92, 1.92, 0.4, 24), darkTrimMat);
      intake.rotation.x = Math.PI / 2;
      intake.position.set(ex, ey, ez - 2.45);
      plane.add(intake);

      const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.9, 16), darkTrimMat);
      spinner.rotation.x = -Math.PI / 2;
      spinner.position.set(ex, ey, ez - 2.65);
      plane.add(spinner);
    });

    this.airplaneGroup.add(plane);
  }

  updateAirplane(dt, time) {
    if (this.airplaneSeaTex) {
      this.airplaneSeaTex.offset.y = (time * 0.12) % 1;
    }
    for (let i = 0; i < this.airplaneClouds.length; i++) {
      const c = this.airplaneClouds[i];
      c.position.z += dt * 20;
      if (c.position.z > 100) {
        c.position.z = -100;
      }
    }
  }

  buildLegendsArena() {
    // 1. Piso de Mármore Preto Luxuoso com Veios Dourados
    const marbleCanvas = document.createElement('canvas');
    marbleCanvas.width = 512;
    marbleCanvas.height = 512;
    const mCtx = marbleCanvas.getContext('2d');
    mCtx.fillStyle = '#0c0b16';
    mCtx.fillRect(0, 0, 512, 512);
    mCtx.strokeStyle = 'rgba(250, 204, 21, 0.22)';
    mCtx.lineWidth = 2;
    for (let i = 0; i < 24; i++) {
      mCtx.beginPath();
      mCtx.moveTo((i * 53) % 512, 0);
      mCtx.bezierCurveTo((i * 97) % 512, 170, (i * 151) % 512, 340, (i * 211) % 512, 512);
      mCtx.stroke();
    }
    const marbleTex = new THREE.CanvasTexture(marbleCanvas);
    marbleTex.wrapS = THREE.RepeatWrapping;
    marbleTex.wrapT = THREE.RepeatWrapping;
    marbleTex.repeat.set(14, 14);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(130, 130),
      new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.24, metalness: 0.35 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.legendsGroup.add(floor);

    // 2. Tapete de Gala Vermelho-Real com Bordas Douradas sob a Quadra
    const carpet = new THREE.Mesh(
      new THREE.PlaneGeometry(13.2, 22.0),
      new THREE.MeshStandardMaterial({ color: 0x6d1124, roughness: 0.72, metalness: 0.08 })
    );
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.y = 0.008;
    carpet.receiveShadow = true;
    this.legendsGroup.add(carpet);

    const goldLineMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0x854d0e,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.2
    });
    const addGoldLine = (w, h, x, z) => {
      const line = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, h), goldLineMat);
      line.position.set(x, 0.015, z);
      this.legendsGroup.add(line);
    };
    addGoldLine(13.4, 0.18, 0, -11.0);
    addGoldLine(13.4, 0.18, 0, 11.0);
    addGoldLine(0.18, 22.2, -6.6, 0);
    addGoldLine(0.18, 22.2, 6.6, 0);

    // 3. Colunas Monumentais Douradas e Mármore ao Redor do Salão
    const columnMat = new THREE.MeshStandardMaterial({ color: 0x1e1b2e, roughness: 0.3, metalness: 0.25 });
    const createRoyalColumn = (x, z) => {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.8, 1.7), goldLineMat);
      base.position.y = 0.4;
      g.add(base);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.65, 11.5, 16), columnMat);
      shaft.position.y = 6.55;
      shaft.castShadow = true;
      g.add(shaft);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.45, 16), goldLineMat);
      ring.position.y = 12.1;
      g.add(ring);
      g.position.set(x, 0, z);
      this.legendsGroup.add(g);
    };
    [-14.5, 14.5].forEach((cx) => {
      [-14, -7, 0, 7, 14].forEach((cz) => createRoyalColumn(cx, cz));
    });
    [-8, 0, 8].forEach((cx) => {
      createRoyalColumn(cx, -17.5);
      createRoyalColumn(cx, 17.5);
    });

    // 4. Painel Monumental "ARENA DAS LENDAS" ao Fundo
    const bannerCanvas = document.createElement('canvas');
    bannerCanvas.width = 512;
    bannerCanvas.height = 128;
    const bCtx = bannerCanvas.getContext('2d');
    const bGrad = bCtx.createLinearGradient(0, 0, 512, 0);
    bGrad.addColorStop(0, '#1e1b2e');
    bGrad.addColorStop(0.5, '#3b0764');
    bGrad.addColorStop(1, '#1e1b2e');
    bCtx.fillStyle = bGrad;
    bCtx.fillRect(0, 0, 512, 128);
    bCtx.strokeStyle = '#facc15';
    bCtx.lineWidth = 6;
    bCtx.strokeRect(4, 4, 504, 120);
    bCtx.fillStyle = '#fde047';
    bCtx.font = 'bold 34px Arial, sans-serif';
    bCtx.textAlign = 'center';
    bCtx.textBaseline = 'middle';
    bCtx.fillText('🏆 ARENA DAS LENDAS 🏆', 256, 64);

    const bannerPanel = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, 3.8, 0.45),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bannerCanvas) })
    );
    bannerPanel.position.set(0, 6.2, -17.0);
    this.legendsGroup.add(bannerPanel);

    // 5. Troféus Gigantes em Pedestais de Honra nos 4 Cantos
    this.legendsTrophies = [];
    const createTrophyPedestal = (x, z) => {
      const g = new THREE.Group();
      const ped = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.5, 2.1), columnMat);
      ped.position.y = 0.75;
      g.add(ped);
      const pedTrim = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.2, 2.25), goldLineMat);
      pedTrim.position.y = 1.5;
      g.add(pedTrim);

      const cupGroup = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.35, 1.1, 12), goldLineMat);
      stem.position.y = 0.55;
      cupGroup.add(stem);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.28, 1.35, 16, 1, true), goldLineMat);
      bowl.material = goldLineMat.clone();
      bowl.material.side = THREE.DoubleSide;
      bowl.position.y = 1.55;
      cupGroup.add(bowl);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 12), goldLineMat);
      orb.position.y = 2.0;
      cupGroup.add(orb);

      cupGroup.position.y = 1.65;
      g.add(cupGroup);
      g.position.set(x, 0, z);
      this.legendsGroup.add(g);
      this.legendsTrophies.push(cupGroup);
    };
    createTrophyPedestal(-10.5, -13.5);
    createTrophyPedestal(10.5, -13.5);
    createTrophyPedestal(-10.5, 13.5);
    createTrophyPedestal(10.5, 13.5);

    // 6. Camarotes VIP Laterais (Vermelho e Dourado) com Pessoas nas Arquibancadas
    const vipMat = new THREE.MeshStandardMaterial({ color: 0x450a0a, roughness: 0.75 });
    this.legendsSpectators = [];
    const galaShirts = [0x111827, 0x7f1d1d, 0xfacc15, 0x1e293b, 0xf8fafc, 0x4c1d95];
    const skinTones = [0xf1c27d, 0xd2996c, 0x8d5524, 0xc68642, 0xe0ac69];

    [-19.5, 19.5].forEach((vx) => {
      for (let tier = 0; tier < 3; tier++) {
        const tierX = vx + (vx > 0 ? tier * 2.4 : -tier * 2.4);
        const tierH = 1.2 + tier * 1.1;
        const stand = new THREE.Mesh(new THREE.BoxGeometry(2.8, tierH, 32), vipMat);
        stand.position.set(tierX, tierH / 2, 0);
        this.legendsGroup.add(stand);

        for (let sz = -13.5; sz <= 13.5; sz += 2.2) {
          const idx = Math.abs(Math.round(sz * 10 + tier * 7 + (vx > 0 ? 3 : 0)));
          if (idx % 5 === 0) continue;
          const spec = this.createArenaSpectator(
            galaShirts[idx % galaShirts.length],
            0x0f172a,
            skinTones[idx % skinTones.length],
            idx % 3 === 0 ? 0xfacc15 : 0x1e293b
          );
          spec.position.set(tierX + (vx > 0 ? -0.4 : 0.4), tierH, sz + ((idx % 3) - 1) * 0.18);
          spec.rotation.y = vx > 0 ? -Math.PI / 2 : Math.PI / 2;
          spec.userData.baseY = tierH;
          spec.userData.phase = idx * 0.65;
          this.legendsGroup.add(spec);
          this.legendsSpectators.push(spec);
        }
      }
    });

    // 7. Cúpula Noturna Dourada e Confetes Comemorativos
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(72, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0x0b0a17, side: THREE.BackSide, fog: false })
    );
    this.legendsGroup.add(dome);

    this.legendsConfetti = [];
    const confColors = [0xfacc15, 0xfef08a, 0xffffff, 0xf59e0b];
    for (let i = 0; i < 90; i++) {
      const piece = new THREE.Mesh(
        new THREE.PlaneGeometry(0.18, 0.28),
        new THREE.MeshBasicMaterial({
          color: confColors[i % confColors.length],
          side: THREE.DoubleSide
        })
      );
      piece.position.set(
        ((i * 37) % 28) - 14,
        1.5 + ((i * 19) % 14),
        ((i * 53) % 30) - 15
      );
      piece.userData = {
        speed: 1.4 + (i % 5) * 0.35,
        swayPhase: i * 0.7
      };
      this.legendsGroup.add(piece);
      this.legendsConfetti.push(piece);
    }
  }

  createArenaSpectator(shirtColor, pantsColor, skinColor, hairColor) {
    const g = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.75 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.8 });
    const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.85 });

    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.16), pantsMat);
    legL.position.set(-0.1, 0.36, 0);
    g.add(legL);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.16), pantsMat);
    legR.position.set(0.1, 0.36, 0);
    g.add(legR);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.24), shirtMat);
    torso.position.y = 1.0;
    g.add(torso);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.26), skinMat);
    head.position.y = 1.44;
    g.add(head);

    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.28), hairMat);
    hair.position.y = 1.59;
    g.add(hair);

    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.48, 0.13), shirtMat);
    armL.position.set(-0.29, 1.02, 0);
    g.add(armL);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.48, 0.13), shirtMat);
    armR.position.set(0.29, 1.02, 0);
    g.add(armR);

    g.userData = { armL, armR, baseY: 0, phase: 0 };
    return g;
  }

  animateSpectatorList(list, time, extraHype = 0) {
    for (let i = 0; i < list.length; i++) {
      const s = list[i];
      const wave = Math.max(0, Math.sin(time * 3.1 + s.userData.phase));
      s.position.y = s.userData.baseY + wave * (0.06 + extraHype * 0.16);
      s.userData.armL.rotation.z = Math.PI / 5 + wave * (0.45 + extraHype);
      s.userData.armR.rotation.z = -Math.PI / 5 - wave * (0.45 + extraHype);
    }
  }

  updateLegends(dt, time) {
    for (let i = 0; i < this.legendsTrophies.length; i++) {
      this.legendsTrophies[i].rotation.y = time * 0.65;
    }
    for (let i = 0; i < this.legendsConfetti.length; i++) {
      const c = this.legendsConfetti[i];
      c.position.y -= c.userData.speed * dt;
      c.position.x += Math.sin(time * 2.2 + c.userData.swayPhase) * dt * 0.45;
      c.rotation.x += dt * 2.8;
      c.rotation.y += dt * 3.4;
      if (c.position.y < 0.15) {
        c.position.y = 14.5;
      }
    }
    this.animateSpectatorList(this.legendsSpectators, time, this.celebrationIntensity * 0.3);
  }

  updateStreet(dt, time) {
    this.animateSpectatorList(this.streetSpectators, time, this.celebrationIntensity * 0.35);
  }

  buildStreetArena() {
    // 1. Céu de Entardecer Urbano (Pôr do sol roxo-alaranjado)
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 512;
    skyCanvas.height = 256;
    const sCtx = skyCanvas.getContext('2d');
    const skyGrad = sCtx.createLinearGradient(0, 0, 0, 256);
    skyGrad.addColorStop(0.0, '#1e1b4b');
    skyGrad.addColorStop(0.38, '#581c87');
    skyGrad.addColorStop(0.68, '#ea580c');
    skyGrad.addColorStop(1.0, '#fde047');
    sCtx.fillStyle = skyGrad;
    sCtx.fillRect(0, 0, 512, 256);
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(125, 24, 16),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(skyCanvas), side: THREE.BackSide, fog: false })
    );
    this.streetGroup.add(skyDome);

    // 2. Chão de Asfalto Urbano com Pintura de Quadra de Rua
    const asphaltCanvas = document.createElement('canvas');
    asphaltCanvas.width = 512;
    asphaltCanvas.height = 512;
    const aCtx = asphaltCanvas.getContext('2d');
    aCtx.fillStyle = '#262930';
    aCtx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 8500; i++) {
      const ax = (i * 83) % 512;
      const ay = (i * 137) % 512;
      aCtx.fillStyle = (i % 2 === 0) ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.22)';
      aCtx.fillRect(ax, ay, 2, 2);
    }
    const asphaltTex = new THREE.CanvasTexture(asphaltCanvas);
    asphaltTex.wrapS = THREE.RepeatWrapping;
    asphaltTex.wrapT = THREE.RepeatWrapping;
    asphaltTex.repeat.set(22, 22);

    const streetGround = new THREE.Mesh(
      new THREE.PlaneGeometry(180, 180),
      new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.9, metalness: 0.05 })
    );
    streetGround.rotation.x = -Math.PI / 2;
    streetGround.receiveShadow = true;
    this.streetGroup.add(streetGround);

    // Quadra pintada no asfalto (azul escuro desgastado + linhas amarelas vibrantes)
    const courtPaint = new THREE.Mesh(
      new THREE.PlaneGeometry(13.2, 22.0),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    courtPaint.rotation.x = -Math.PI / 2;
    courtPaint.position.y = 0.008;
    courtPaint.receiveShadow = true;
    this.streetGroup.add(courtPaint);

    const yellowPaintMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const addStreetLine = (w, h, x, z) => {
      const l = new THREE.Mesh(new THREE.PlaneGeometry(w, h), yellowPaintMat);
      l.rotation.x = -Math.PI / 2;
      l.position.set(x, 0.014, z);
      this.streetGroup.add(l);
    };
    addStreetLine(13.3, 0.14, 0, -11.0);
    addStreetLine(13.3, 0.14, 0, 11.0);
    addStreetLine(0.14, 22.1, -6.6, 0);
    addStreetLine(0.14, 22.1, 6.6, 0);

    // 3. Alambrado / Grade Metálica ao Redor da Quadra de Rua
    const fenceCanvas = document.createElement('canvas');
    fenceCanvas.width = 128;
    fenceCanvas.height = 128;
    const fCtx = fenceCanvas.getContext('2d');
    fCtx.clearRect(0, 0, 128, 128);
    fCtx.strokeStyle = 'rgba(203, 213, 225, 0.72)';
    fCtx.lineWidth = 3;
    for (let i = -128; i < 256; i += 24) {
      fCtx.beginPath(); fCtx.moveTo(i, 0); fCtx.lineTo(i + 128, 128); fCtx.stroke();
      fCtx.beginPath(); fCtx.moveTo(i + 128, 0); fCtx.lineTo(i, 128); fCtx.stroke();
    }
    const fenceTex = new THREE.CanvasTexture(fenceCanvas);
    fenceTex.wrapS = THREE.RepeatWrapping;
    fenceTex.wrapT = THREE.RepeatWrapping;
    fenceTex.repeat.set(14, 3);
    const fenceMat = new THREE.MeshBasicMaterial({
      map: fenceTex,
      transparent: true,
      side: THREE.DoubleSide
    });
    const postMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.4 });

    const createFenceSegment = (x, z, w, d, rotY = 0) => {
      const g = new THREE.Group();
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, 3.6), fenceMat);
      mesh.position.y = 1.8;
      g.add(mesh);
      const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, w, 8), postMat);
      topBar.rotation.z = Math.PI / 2;
      topBar.position.y = 3.6;
      g.add(topBar);
      for (let px = -w / 2; px <= w / 2; px += 4.5) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.7, 8), postMat);
        post.position.set(px, 1.85, 0);
        g.add(post);
      }
      g.position.set(x, 0, z);
      g.rotation.y = rotY;
      this.streetGroup.add(g);
    };
    createFenceSegment(-9.6, 0, 27, 0.1, Math.PI / 2);
    createFenceSegment(9.6, 0, 27, 0.1, Math.PI / 2);
    createFenceSegment(0, -13.5, 19.2, 0.1, 0);
    createFenceSegment(0, 14.5, 19.2, 0.1, 0);

    // 4. Muros de Tijolos com Grafite Urbano atrás do Alambrado
    const graffCanvas = document.createElement('canvas');
    graffCanvas.width = 512;
    graffCanvas.height = 256;
    const gCtx = graffCanvas.getContext('2d');
    gCtx.fillStyle = '#5c3a2e';
    gCtx.fillRect(0, 0, 512, 256);
    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < 12; c++) {
        gCtx.fillStyle = ((r + c) % 2 === 0) ? '#6e4537' : '#4f3126';
        gCtx.fillRect((c * 44 + (r % 2) * 20) % 512, r * 16 + 1, 41, 14);
      }
    }
    // Spray colorido de rua
    [['#f97316', 110, 110, 62], ['#38bdf8', 250, 128, 72], ['#ec4899', 390, 115, 58]].forEach(([col, cx, cy, rad]) => {
      const sp = gCtx.createRadialGradient(cx, cy, 6, cx, cy, rad);
      sp.addColorStop(0, col);
      sp.addColorStop(1, 'rgba(0,0,0,0)');
      gCtx.fillStyle = sp;
      gCtx.beginPath();
      gCtx.arc(cx, cy, rad, 0, Math.PI * 2);
      gCtx.fill();
    });
    gCtx.fillStyle = '#facc15';
    gCtx.font = 'bold 42px Arial, sans-serif';
    gCtx.textAlign = 'center';
    gCtx.fillText('DESAFIO DAS RUAS', 256, 136);

    const graffTex = new THREE.CanvasTexture(graffCanvas);
    const graffMat = new THREE.MeshStandardMaterial({ map: graffTex, roughness: 0.85 });
    const createGraffWall = (x, z, w, h, d) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), graffMat);
      wall.position.set(x, h / 2, z);
      wall.castShadow = true;
      wall.receiveShadow = true;
      this.streetGroup.add(wall);
    };
    createGraffWall(0, -16.2, 26, 4.4, 0.8);
    createGraffWall(-13.2, 0, 0.8, 4.4, 32);
    createGraffWall(13.2, 0, 0.8, 4.4, 32);

    // 5. Caixas de Som Urbanas, Cones e Postes de Luz da Rua
    const speakerMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.6 });
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.45 });
    [[-8.6, -12.2], [8.6, -12.2], [-8.6, 12.2], [8.6, 12.2]].forEach(([sx, sz]) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.8, 0.9), speakerMat);
      box.position.set(sx, 0.9, sz);
      box.lookAt(0, 0.9, 0);
      this.streetGroup.add(box);

      const woofer = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.1, 16), yellowPaintMat);
      woofer.rotation.x = Math.PI / 2;
      woofer.position.set(sx * 0.95, 1.15, sz * 0.95);
      woofer.lookAt(0, 1.15, 0);
      this.streetGroup.add(woofer);
    });

    [[-7.4, -7.5], [7.4, -7.5], [-7.4, 7.5], [7.4, 7.5]].forEach(([kx, kz]) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.65, 12), coneMat);
      cone.position.set(kx, 0.32, kz);
      this.streetGroup.add(cone);
    });

    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    [[-10.4, -9], [-10.4, 9], [10.4, -9], [10.4, 9]].forEach(([lx, lz]) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 7.5, 8), postMat);
      pole.position.set(lx, 3.75, lz);
      this.streetGroup.add(pole);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 10), bulbMat);
      lamp.position.set(lx * 0.92, 7.4, lz);
      this.streetGroup.add(lamp);
    });

    // 6. Prédios Urbanos no Horizonte
    const winCanvas = document.createElement('canvas');
    winCanvas.width = 128;
    winCanvas.height = 256;
    const wCtx = winCanvas.getContext('2d');
    wCtx.fillStyle = '#1e293b';
    wCtx.fillRect(0, 0, 128, 256);
    for (let y = 12; y < 244; y += 22) {
      for (let x = 12; x < 116; x += 24) {
        wCtx.fillStyle = ((x + y) % 3 === 0) ? '#fde047' : '#0f172a';
        wCtx.fillRect(x, y, 14, 14);
      }
    }
    const bldgTex = new THREE.CanvasTexture(winCanvas);
    bldgTex.wrapS = THREE.RepeatWrapping;
    bldgTex.wrapT = THREE.RepeatWrapping;
    bldgTex.repeat.set(2, 3);
    const bldgMat = new THREE.MeshStandardMaterial({ map: bldgTex, roughness: 0.7 });

    [
      [-22, -26, 10, 26, 10], [-8, -28, 12, 34, 10], [8, -28, 11, 28, 10], [23, -25, 10, 32, 10],
      [-24, -4, 9, 24, 14], [-24, 14, 10, 29, 12], [24, -4, 9, 27, 14], [24, 14, 10, 22, 12]
    ].forEach(([bx, bz, bw, bh, bd]) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), bldgMat);
      b.position.set(bx, bh / 2, bz);
      this.streetGroup.add(b);
    });

    // 7. Pessoas Atrás da Grade Espectando a Partida de Rua
    this.streetSpectators = [];
    const streetShirts = [0xf97316, 0x38bdf8, 0xe11d48, 0x22c55e, 0xfacc15, 0x1e293b, 0xa855f7];
    const streetSkins = [0xf1c27d, 0xd2996c, 0x8d5524, 0xc68642, 0xe0ac69];
    const addStreetFan = (x, z, rotY, idx) => {
      const fan = this.createArenaSpectator(
        streetShirts[idx % streetShirts.length],
        idx % 2 === 0 ? 0x1e293b : 0x334155,
        streetSkins[idx % streetSkins.length],
        idx % 3 === 0 ? 0xf97316 : 0x111827
      );
      fan.position.set(x, 0, z);
      fan.rotation.y = rotY;
      fan.userData.baseY = 0;
      fan.userData.phase = idx * 0.85;
      this.streetGroup.add(fan);
      this.streetSpectators.push(fan);
    };

    let fanIdx = 0;
    for (let z = -10.5; z <= 10.5; z += 2.3) {
      if (fanIdx % 4 !== 0) addStreetFan(-10.8, z + ((fanIdx % 2) * 0.2), Math.PI / 2, fanIdx);
      if ((fanIdx + 1) % 4 !== 0) addStreetFan(10.8, z - ((fanIdx % 2) * 0.2), -Math.PI / 2, fanIdx + 1);
      fanIdx += 2;
    }
    for (let x = -7.2; x <= 7.2; x += 2.4) {
      addStreetFan(x, -14.6, 0, fanIdx++);
    }
  }

  // --- MESA OFICIAL AMPLIADA E DESTACADA ---
  buildUltraVisibleTable() {
    this.tableGroup = new THREE.Group();

    const L = CONFIG.tableLength;
    const W = CONFIG.tableWidth;
    const H_center = CONFIG.tableHeightCenter;
    const drop = CONFIG.tableCurveDrop;
    const segmentsZ = 48;
    const segmentsX = 24;

    const a = drop / ((L / 2) * (L / 2));
    this.curveFactorA = a;
    this.tableYCenter = H_center;

    const tableGeom = new THREE.BufferGeometry();
    const vertices = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    for (let iz = 0; iz <= segmentsZ; iz++) {
      const v = iz / segmentsZ;
      const z = -L / 2 + v * L;
      const y = H_center - a * (z * z);
      const dy_dz = -2 * a * z;

      for (let ix = 0; ix <= segmentsX; ix++) {
        const u = ix / segmentsX;
        const x = -W / 2 + u * W;

        vertices.push(x, y, z);
        const ny = 1 / Math.sqrt(1 + dy_dz * dy_dz);
        const nz = -dy_dz / Math.sqrt(1 + dy_dz * dy_dz);
        normals.push(0, ny, nz);
        uvs.push(u, v);
      }
    }

    for (let iz = 0; iz < segmentsZ; iz++) {
      for (let ix = 0; ix < segmentsX; ix++) {
        const aIdx = iz * (segmentsX + 1) + ix;
        const bIdx = aIdx + 1;
        const cIdx = (iz + 1) * (segmentsX + 1) + ix;
        const dIdx = cIdx + 1;
        indices.push(aIdx, cIdx, bIdx);
        indices.push(bIdx, cIdx, dIdx);
      }
    }

    tableGeom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    tableGeom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    tableGeom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    tableGeom.setIndex(indices);

    const tableCanvas = document.createElement('canvas');
    tableCanvas.width = 1024;
    tableCanvas.height = 2048;
    const tCtx = tableCanvas.getContext('2d');

    tCtx.fillStyle = '#1d4ed8';
    tCtx.fillRect(0, 0, 1024, 2048);

    const grad = tCtx.createLinearGradient(0, 0, 0, 2048);
    grad.addColorStop(0, '#172554');
    grad.addColorStop(0.5, '#2563eb');
    grad.addColorStop(1, '#172554');
    tCtx.fillStyle = grad;
    tCtx.fillRect(16, 16, 1024 - 32, 2048 - 32);

    tCtx.lineWidth = 32;
    tCtx.strokeStyle = '#ffffff';
    tCtx.strokeRect(16, 16, 1024 - 32, 2048 - 32);

    tCtx.fillStyle = '#ffffff';
    tCtx.fillRect(0, 380, 1024, 28);
    tCtx.fillRect(0, 2048 - 408, 1024, 28);
    tCtx.fillRect(504, 0, 16, 2048);

    const drawEmblem = (cy) => {
      tCtx.beginPath();
      tCtx.arc(512, cy, 80, 0, Math.PI * 2);
      tCtx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      tCtx.fill();
      tCtx.lineWidth = 6;
      tCtx.strokeStyle = '#ffffff';
      tCtx.stroke();
    };
    drawEmblem(680);
    drawEmblem(2048 - 680);

    const tableTex = new THREE.CanvasTexture(tableCanvas);
    const tableMat = new THREE.MeshStandardMaterial({
      map: tableTex,
      roughness: 0.25,
      metalness: 0.15,
      side: THREE.DoubleSide
    });

    const tableMesh = new THREE.Mesh(tableGeom, tableMat);
    tableMesh.castShadow = true;
    tableMesh.receiveShadow = true;
    this.tableGroup.add(tableMesh);

    // Bordas laterais ciano
    const curvePointsLeft = [];
    const curvePointsRight = [];
    for (let iz = 0; iz <= segmentsZ; iz++) {
      const v = iz / segmentsZ;
      const z = -L / 2 + v * L;
      const y = H_center - a * (z * z) + 0.007;
      curvePointsLeft.push(new THREE.Vector3(-W / 2, y, z));
      curvePointsRight.push(new THREE.Vector3(W / 2, y, z));
    }
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, linewidth: 5 });
    const edgeLeft = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curvePointsLeft), edgeMat);
    const edgeRight = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curvePointsRight), edgeMat);
    this.tableGroup.add(edgeLeft);
    this.tableGroup.add(edgeRight);

    // Rede Central
    const netGeo = new THREE.BoxGeometry(W, CONFIG.netHeight, 0.024);
    const netMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.82,
      roughness: 0.1
    });
    this.netMesh = new THREE.Mesh(netGeo, netMat);
    this.netMesh.position.set(0, H_center + CONFIG.netHeight / 2, 0);
    this.netMesh.castShadow = true;
    this.tableGroup.add(this.netMesh);

    const netTop = new THREE.Mesh(
      new THREE.BoxGeometry(W + 0.08, 0.024, 0.034),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 })
    );
    netTop.position.set(0, H_center + CONFIG.netHeight, 0);
    this.tableGroup.add(netTop);

    const postMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.6, roughness: 0.3 });
    const postGeo = new THREE.CylinderGeometry(0.03, 0.03, CONFIG.netHeight + 0.1, 12);

    const postLeft = new THREE.Mesh(postGeo, postMat);
    postLeft.position.set(-W / 2 - 0.035, H_center + CONFIG.netHeight / 2 - 0.02, 0);
    this.tableGroup.add(postLeft);

    const postRight = new THREE.Mesh(postGeo, postMat);
    postRight.position.set(W / 2 + 0.035, H_center + CONFIG.netHeight / 2 - 0.02, 0);
    this.tableGroup.add(postRight);

    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 });
    const legGeo = new THREE.BoxGeometry(0.1, 0.70, 0.1);
    [
      [-W * 0.42, 0.35, -L * 0.38],
      [W * 0.42, 0.35, -L * 0.38],
      [-W * 0.42, 0.35, L * 0.38],
      [W * 0.42, 0.35, L * 0.38]
    ].forEach(p => {
      const leg = new THREE.Mesh(legGeo, frameMat);
      leg.position.set(...p);
      leg.castShadow = true;
      this.tableGroup.add(leg);
    });

    this.scene.add(this.tableGroup);
  }

  buildRefereeNPC() {
    this.refereeGroup = new THREE.Group();
    this.refereeGroup.position.set(2.6, 0, 0);
    this.refereeGroup.rotation.y = -Math.PI / 2;

    const standMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
    const platform = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 0.9), standMat);
    platform.position.y = 1.05;
    this.refereeGroup.add(platform);

    const postGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.05, 8);
    [[-0.38, 0.52, -0.38], [0.38, 0.52, -0.38], [-0.38, 0.52, 0.38], [0.38, 0.52, 0.38]].forEach(pos => {
      const leg = new THREE.Mesh(postGeo, standMat);
      leg.position.set(...pos);
      this.refereeGroup.add(leg);
    });

    const refCanvas = document.createElement('canvas');
    refCanvas.width = 128;
    refCanvas.height = 128;
    const rCtx = refCanvas.getContext('2d');
    rCtx.fillStyle = '#ffffff';
    rCtx.fillRect(0, 0, 128, 128);
    rCtx.fillStyle = '#0f172a';
    for (let x = 0; x < 128; x += 16) {
      rCtx.fillRect(x, 0, 8, 128);
    }
    const shirtTex = new THREE.CanvasTexture(refCanvas);
    const shirtMat = new THREE.MeshStandardMaterial({ map: shirtTex, roughness: 0.7 });

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.6, 12), shirtMat);
    torso.position.y = 1.45;
    this.refereeGroup.add(torso);

    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
    const legGeo = new THREE.BoxGeometry(0.14, 0.45, 0.14);
    const legL = new THREE.Mesh(legGeo, pantsMat);
    legL.position.set(-0.11, 1.0, 0.15);
    legL.rotation.x = Math.PI / 3;
    this.refereeGroup.add(legL);
    const legR = legL.clone();
    legR.position.x = 0.11;
    this.refereeGroup.add(legR);

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf5d0b0 });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), skinMat);
    head.position.y = 1.88;
    this.refereeGroup.add(head);

    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
    cap.position.y = 1.92;
    this.refereeGroup.add(cap);

    const whistle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.08), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8 }));
    whistle.position.set(0, 1.82, 0.18);
    this.refereeGroup.add(whistle);

    this.refereeArmPivot = new THREE.Group();
    this.refereeArmPivot.position.set(-0.25, 1.68, 0);

    const armGeo = new THREE.CylinderGeometry(0.06, 0.05, 0.55, 8);
    const armMesh = new THREE.Mesh(armGeo, shirtMat);
    armMesh.position.y = -0.25;

    const handMesh = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), skinMat);
    handMesh.position.y = -0.52;
    armMesh.add(handMesh);

    this.refereeArmPivot.add(armMesh);
    this.refereeGroup.add(this.refereeArmPivot);

    this.gymGroup.add(this.refereeGroup);

    this.refereeTargetAngleZ = 0;
    this.refereeCurrentAngleZ = 0;
  }

  refereePointTo(winner) {
    sounds.playWhistle();
    if (winner === 'player') {
      this.refereeTargetAngleZ = 1.45;
      this.celebrationIntensity = 2.0; // torcida vibra forte!
    } else {
      this.refereeTargetAngleZ = -1.45;
      this.celebrationIntensity = 0.8;
    }
    setTimeout(() => {
      this.refereeTargetAngleZ = 0;
    }, 2200);
  }

  getTableHeightAtZ(z) {
    if (Math.abs(z) > CONFIG.tableLength / 2) return null;
    return this.tableYCenter - this.curveFactorA * (z * z);
  }

  getTableNormalAtZ(z) {
    const dy_dz = -2 * this.curveFactorA * z;
    const len = Math.sqrt(1 + dy_dz * dy_dz);
    return new THREE.Vector3(0, 1 / len, -dy_dz / len);
  }

  // --- BOLA OFICIAL MIKASA FT-5 GOALMASTER (FOOTVOLLEY BALL) ---
  buildBall() {
    const ballCanvas = document.createElement('canvas');
    ballCanvas.width = 1024;
    ballCanvas.height = 512;
    const bCtx = ballCanvas.getContext('2d');

    // 1. Base de couro branco nobre da Mikasa FT-5
    bCtx.fillStyle = '#f8fafc';
    bCtx.fillRect(0, 0, 1024, 512);

    // Textura sutil de couro com granulação realista
    bCtx.fillStyle = 'rgba(0, 0, 0, 0.02)';
    for (let py = 0; py < 512; py += 4) {
      for (let px = 0; px < 1024; px += 4) {
        if ((px + py) % 8 === 0) {
          bCtx.fillRect(px, py, 2, 2);
        }
      }
    }

    // Função para desenhar triângulos pretos característicos da Mikasa
    const drawMikasaTriangle = (cx, cy, size, rot = 0, isGoldMaster = false) => {
      bCtx.save();
      bCtx.translate(cx, cy);
      bCtx.rotate(rot);

      bCtx.beginPath();
      bCtx.moveTo(0, -size);
      bCtx.lineTo(size * 0.95, size * 0.7);
      bCtx.lineTo(-size * 0.95, size * 0.7);
      bCtx.closePath();

      // Preto profundo levemente acetinado
      bCtx.fillStyle = '#111827';
      bCtx.fill();

      // Costura na borda do gomo
      bCtx.lineWidth = 3;
      bCtx.strokeStyle = '#e2e8f0';
      bCtx.stroke();

      // Se for o gomo do "Goalmaster", desenha o boneco dourado chutando
      if (isGoldMaster) {
        bCtx.fillStyle = '#facc15';
        // Silhueta dourada do jogador chutando estilo Goalmaster da Mikasa
        bCtx.beginPath();
        // Cabeça
        bCtx.arc(0, 14, 5, 0, Math.PI * 2);
        bCtx.fill();

        // Tronco inclinado
        bCtx.beginPath();
        bCtx.moveTo(0, 18);
        bCtx.lineTo(-8, 30);
        bCtx.lineTo(-4, 32);
        bCtx.lineTo(3, 20);
        bCtx.fill();

        // Perna de chute estendida no ar
        bCtx.beginPath();
        bCtx.moveTo(-8, 30);
        bCtx.lineTo(-24, 20);
        bCtx.lineTo(-22, 16);
        bCtx.lineTo(-5, 27);
        bCtx.fill();

        // Perna de apoio
        bCtx.beginPath();
        bCtx.moveTo(-4, 32);
        bCtx.lineTo(6, 42);
        bCtx.lineTo(10, 40);
        bCtx.lineTo(0, 31);
        bCtx.fill();

        // Braços no ar para equilíbrio
        bCtx.beginPath();
        bCtx.moveTo(0, 22);
        bCtx.lineTo(14, 16);
        bCtx.lineTo(12, 13);
        bCtx.lineTo(-2, 19);
        bCtx.fill();

        // Texto dourado cursivo Goalmaster
        bCtx.fillStyle = '#facc15';
        bCtx.font = 'italic bold 9px Georgia, serif';
        bCtx.textAlign = 'center';
        bCtx.fillText('Goalmaster', 4, 53);
      }

      bCtx.restore();
    };

    // Função para desenhar o selo central oficial Mikasa FT-5
    const drawMikasaLogo = (cx, cy) => {
      bCtx.save();
      bCtx.fillStyle = '#0f172a';
      bCtx.textAlign = 'center';

      // Estrela no topo da letra I
      bCtx.font = '900 16px Arial';
      bCtx.fillText('★', cx - 9, cy - 23);

      // Logo MIKASA oficial
      bCtx.font = '900 32px Arial, Helvetica, sans-serif';
      bCtx.fillText('MIKASA', cx, cy - 2);

      // JAPAN
      bCtx.font = 'bold 10px Arial';
      bCtx.letterSpacing = '2px';
      bCtx.fillText('JAPAN', cx + 22, cy + 12);

      // FT-5 clássico bem destacado
      bCtx.font = '900 24px Arial, Helvetica, sans-serif';
      bCtx.fillText('FT-5', cx, cy + 38);

      // Footvolley ball
      bCtx.font = '600 12px Arial';
      bCtx.fillText('Footvolley ball', cx, cy + 58);

      bCtx.restore();
    };

    // Desenha as marcas e triângulos nos dois lados da esfera (frontal e traseiro)
    [256, 768].forEach((centerX, idx) => {
      const centerY = 256;

      // Triângulos pretos ao redor do painel central branco da Mikasa
      // 1. Triângulo superior
      drawMikasaTriangle(centerX, centerY - 145, 52, 0);
      // 2. Triângulo inferior com o Goalmaster dourado oficial!
      drawMikasaTriangle(centerX, centerY + 145, 54, Math.PI, true);
      // 3. Triângulos laterais
      drawMikasaTriangle(centerX - 140, centerY - 45, 50, -Math.PI / 3);
      drawMikasaTriangle(centerX + 140, centerY - 45, 50, Math.PI / 3);
      drawMikasaTriangle(centerX - 135, centerY + 75, 50, -Math.PI / 1.5);
      drawMikasaTriangle(centerX + 135, centerY + 75, 50, Math.PI / 1.5);

      // Selo central Mikasa FT-5
      drawMikasaLogo(centerX, centerY);
    });

    // Triângulos adicionais nos polos e costuras geométricas
    [0, 512, 1024].forEach(px => {
      drawMikasaTriangle(px, 120, 48, Math.PI / 2);
      drawMikasaTriangle(px, 392, 48, -Math.PI / 2);
    });

    // Linhas de costura sutis entre os gomos de couro
    bCtx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    bCtx.lineWidth = 2.5;
    [256, 768].forEach(cx => {
      bCtx.beginPath();
      bCtx.arc(cx, 256, 92, 0, Math.PI * 2);
      bCtx.stroke();
    });

    const ballTex = new THREE.CanvasTexture(ballCanvas);

    // Geometria esférica de alta definição para a bola rolar lisa
    const ballGeo = new THREE.SphereGeometry(CONFIG.ballRadius, 32, 32);
    const ballMat = new THREE.MeshStandardMaterial({
      map: ballTex,
      roughness: 0.28,   // Brilho acetinado do couro legítimo Mikasa
      metalness: 0.08
    });

    this.ball = new THREE.Mesh(ballGeo, ballMat);
    this.ball.castShadow = true;
    this.scene.add(this.ball);

    // Anel de luz ao ajeitar a bola no [Z]
    const ringGeo = new THREE.RingGeometry(0.18, 0.24, 24);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0 });
    this.controlRing = new THREE.Mesh(ringGeo, ringMat);
    this.controlRing.rotation.x = -Math.PI / 2;
    this.scene.add(this.controlRing);

    const shadowGeo = new THREE.CircleGeometry(CONFIG.ballRadius * 1.3, 16);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.4
    });
    this.ballShadow = new THREE.Mesh(shadowGeo, shadowMat);
    this.ballShadow.rotation.x = -Math.PI / 2;
    this.ballShadow.position.y = 0.01;
    this.scene.add(this.ballShadow);

    this.ballVel = new THREE.Vector3(0, 0, 0);
  }

  // --- TEXTURAS PROCEDURAIS DOS JOGADORES (ESTILO GTA VI / EA FC) ---
  createFaceTexture(skinHex, beardStyle = 'full', fadeStyle = 'short') {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');

    // Base da pele
    ctx.fillStyle = skinHex;
    ctx.fillRect(0, 0, 512, 256);

    // Sombreamento sutil facial (maçãs do rosto e mandíbula)
    const faceShade = ctx.createRadialGradient(256, 135, 25, 256, 135, 130);
    faceShade.addColorStop(0, 'rgba(255,255,255,0.08)');
    faceShade.addColorStop(1, 'rgba(0,0,0,0.14)');
    ctx.fillStyle = faceShade;
    ctx.fillRect(140, 60, 232, 190);

    // Cabelo topo + degradê (fade) nas laterais e nuca
    ctx.fillStyle = '#141110';
    ctx.fillRect(0, 0, 512, 68);

    // Degradê lateral e traseiro (fade)
    const fadeGrad = ctx.createLinearGradient(0, 62, 0, 128);
    fadeGrad.addColorStop(0, '#141110');
    fadeGrad.addColorStop(0.55, 'rgba(20, 17, 16, 0.35)');
    fadeGrad.addColorStop(1, 'rgba(20, 17, 16, 0)');
    ctx.fillStyle = fadeGrad;
    ctx.fillRect(0, 62, 185, 66);
    ctx.fillRect(327, 62, 185, 66);

    // Recorte frontal da testa (hairline reto natural)
    ctx.fillStyle = skinHex;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(195, 58, 122, 34, 10) : ctx.fillRect(195, 58, 122, 34);
    ctx.fill();

    // Costeletas descendo para a barba
    ctx.fillStyle = '#181412';
    ctx.fillRect(182, 92, 12, 65);
    ctx.fillRect(318, 92, 12, 65);

    // Sobrancelhas marcadas
    ctx.fillStyle = '#141110';
    ctx.fillRect(216, 106, 28, 6);
    ctx.fillRect(268, 106, 28, 6);

    // Olhos expressivos
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(230, 121, 10, 5.5, 0, 0, Math.PI * 2);
    ctx.ellipse(282, 121, 10, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1e140e';
    ctx.beginPath();
    ctx.arc(230, 121, 4.5, 0, Math.PI * 2);
    ctx.arc(282, 121, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(232, 119, 1.4, 0, Math.PI * 2);
    ctx.arc(284, 119, 1.4, 0, Math.PI * 2);
    ctx.fill();

    // Barba e bigode
    if (beardStyle === 'full') {
      // Barba aparada + bigode desenhado (estilo foto do Lucas)
      ctx.fillStyle = 'rgba(18, 14, 12, 0.88)';
      ctx.beginPath();
      ctx.moveTo(182, 148);
      ctx.quadraticCurveTo(195, 226, 256, 232);
      ctx.quadraticCurveTo(317, 226, 330, 148);
      ctx.lineTo(316, 152);
      ctx.quadraticCurveTo(298, 206, 256, 208);
      ctx.quadraticCurveTo(214, 206, 196, 152);
      ctx.closePath();
      ctx.fill();

      // Bigode desenhado
      ctx.fillStyle = '#141110';
      ctx.beginPath();
      ctx.moveTo(222, 162);
      ctx.quadraticCurveTo(256, 150, 290, 162);
      ctx.lineTo(286, 169);
      ctx.quadraticCurveTo(256, 161, 226, 169);
      ctx.closePath();
      ctx.fill();

      // Cavanhaque / queixo preenchido
      ctx.fillRect(236, 180, 40, 38);

      // Leve sorriso / boca
      ctx.fillStyle = '#8d4c43';
      ctx.beginPath();
      ctx.ellipse(256, 173, 14, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(246, 171, 20, 2.5);
    } else {
      // Barba leve rala (estilo foto do Player 2)
      ctx.fillStyle = 'rgba(20, 16, 14, 0.35)';
      ctx.beginPath();
      ctx.moveTo(188, 156);
      ctx.quadraticCurveTo(256, 236, 324, 156);
      ctx.lineTo(314, 198);
      ctx.quadraticCurveTo(256, 228, 198, 198);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#6b3a34';
      ctx.beginPath();
      ctx.ellipse(256, 172, 13, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  createTattooSkinTexture(skinHex, pattern = 'arm') {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');

    ctx.fillStyle = skinHex;
    ctx.fillRect(0, 0, 256, 256);

    // Tatuagem realista sombreada (preto/grafite translúcido sobre a pele)
    ctx.strokeStyle = 'rgba(18, 22, 28, 0.72)';
    ctx.fillStyle = 'rgba(18, 22, 28, 0.45)';

    const startY = pattern === 'leg' ? 40 : 24;
    const endY = pattern === 'leg' ? 226 : 210;

    for (let y = startY; y < endY; y += 28) {
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(16, y);
      ctx.bezierCurveTo(84, y - 18, 172, y + 18, 240, y);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(64 + ((y * 7) % 128), y + 8, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(40 + ((y * 3) % 140), y - 10);
      ctx.lineTo(68 + ((y * 5) % 140), y + 16);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }

  createTracksuitTextures() {
    // Jaqueta preta com zíper, 3 listras brancas nos ombros e logo branco no peito esquerdo
    const jacketC = document.createElement('canvas');
    jacketC.width = 256;
    jacketC.height = 256;
    const jCtx = jacketC.getContext('2d');
    jCtx.fillStyle = '#11141b';
    jCtx.fillRect(0, 0, 256, 256);

    // Zíper frontal central (u = 0.5 -> x = 128 com thetaStart = -Math.PI)
    jCtx.fillStyle = '#272c38';
    jCtx.fillRect(125, 0, 6, 256);
    jCtx.fillStyle = '#94a3b8';
    jCtx.fillRect(127, 0, 2, 256);

    // 3 listras brancas nos ombros (direita x~64, esquerda x~192)
    jCtx.fillStyle = '#f8fafc';
    [54, 62, 70, 182, 190, 198].forEach(sx => jCtx.fillRect(sx, 0, 4, 34));

    // Logo trevo esportivo branco no peito esquerdo (x ~ 165)
    jCtx.fillStyle = '#f8fafc';
    jCtx.beginPath();
    jCtx.ellipse(164, 72, 5, 10, -0.4, 0, Math.PI * 2);
    jCtx.ellipse(170, 70, 4.5, 11, 0, 0, Math.PI * 2);
    jCtx.ellipse(176, 72, 5, 10, 0.4, 0, Math.PI * 2);
    jCtx.fill();
    jCtx.fillRect(160, 80, 20, 3);

    // Textura 3 listras brancas para mangas e calça (u = 0.25 -> x = 32 -> +X)
    const stripeC = document.createElement('canvas');
    stripeC.width = 128;
    stripeC.height = 128;
    const sCtx = stripeC.getContext('2d');
    sCtx.fillStyle = '#101218';
    sCtx.fillRect(0, 0, 128, 128);
    // 3 listras brancas verticais na lateral externa (+X)
    sCtx.fillStyle = '#f8fafc';
    [22, 30, 38].forEach(sx => sCtx.fillRect(sx, 0, 4, 128));

    return {
      jacketTex: new THREE.CanvasTexture(jacketC),
      stripeTex: new THREE.CanvasTexture(stripeC)
    };
  }

  createCharacter(profile) {
    const group = new THREE.Group();
    const isLucas = (profile === 'lucas');

    const skinHex = isLucas ? '#c68655' : '#8d5534';
    const skinMat = new THREE.MeshStandardMaterial({ color: skinHex, roughness: 0.68, metalness: 0.02 });
    const hairMat = new THREE.MeshStandardMaterial({ color: '#141110', roughness: 0.92 });

    const tracksuit = isLucas ? null : this.createTracksuitTextures();
    const shirtMat = isLucas
      ? new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.85 })
      : new THREE.MeshStandardMaterial({ map: tracksuit.jacketTex, roughness: 0.46, metalness: 0.08 });
    const shortsOrPantsMat = isLucas
      ? new THREE.MeshStandardMaterial({ color: 0x0d0f14, roughness: 0.82 })
      : new THREE.MeshStandardMaterial({ map: tracksuit.stripeTex, roughness: 0.55 });

    // 1. TRONCO ATLÉTICO (orientação frontal = +Z)
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.92, 0);

    const torso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.205, 0.17, 0.52, 16, 1, false, -Math.PI, Math.PI * 2),
      shirtMat
    );
    torso.scale.set(1.14, 1, 0.74);
    torso.position.y = 0.26;
    torso.castShadow = true;
    torsoGroup.add(torso);

    // Gola: camiseta redonda (Lucas) vs gola alta de jaqueta (Player 2)
    if (isLucas) {
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.082, 0.015, 8, 18),
        shirtMat
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0, 0.52, 0.01);
      torsoGroup.add(collar);
    } else {
      const highCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.105, 0.09, 14),
        new THREE.MeshStandardMaterial({ color: 0x11141b, roughness: 0.45 })
      );
      highCollar.position.set(0, 0.54, 0.0);
      highCollar.castShadow = true;
      torsoGroup.add(highCollar);
    }

    // Cintura / Quadril
    const pelvis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.172, 0.178, 0.14, 14),
      new THREE.MeshStandardMaterial({ color: isLucas ? 0x0d0f14 : 0x101218, roughness: 0.8 })
    );
    pelvis.scale.set(1.12, 1, 0.74);
    pelvis.position.y = -0.02;
    pelvis.castShadow = true;
    torsoGroup.add(pelvis);

    // Pescoço
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.068, 0.14, 12), skinMat);
    neck.position.set(0, 0.56, 0.01);
    neck.castShadow = true;
    torsoGroup.add(neck);

    // 2. CABEÇA COM TEXTURA FACIAL, BARBA E CABELO FADE
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.71, 0.015);

    const faceTex = this.createFaceTexture(skinHex, isLucas ? 'full' : 'stubble');
    const headMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.72 });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.132, 24, 20), headMat);
    head.rotation.y = -Math.PI / 2; // Alinha centro da textura facial em +Z
    head.scale.set(0.96, 1.08, 0.92);
    head.castShadow = true;
    headGroup.add(head);

    // Nariz 3D sutil e orelhas
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.042, 0.035), skinMat);
    nose.position.set(0, -0.008, 0.125);
    nose.rotation.x = -0.2;
    headGroup.add(nose);

    const earGeo = new THREE.SphereGeometry(0.026, 8, 8);
    const earL = new THREE.Mesh(earGeo, skinMat);
    earL.scale.set(0.45, 1.1, 0.75);
    earL.position.set(0.124, -0.005, -0.01);
    headGroup.add(earL);
    const earR = earL.clone();
    earR.position.x = -0.124;
    headGroup.add(earR);

    // Volume do cabelo no topo (fade nas laterais já pintado na textura)
    if (isLucas) {
      const hairCap = new THREE.Mesh(
        new THREE.SphereGeometry(0.134, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.42),
        hairMat
      );
      hairCap.scale.set(0.92, 1.06, 0.95);
      hairCap.position.set(0, 0.012, -0.005);
      headGroup.add(hairCap);
    } else {
      // High-top fade crespo (estilo Foto 2)
      const highTop = new THREE.Mesh(
        new THREE.CylinderGeometry(0.088, 0.098, 0.11, 14),
        hairMat
      );
      highTop.scale.set(0.95, 1, 1.05);
      highTop.position.set(0, 0.145, -0.01);
      highTop.castShadow = true;
      headGroup.add(highTop);
    }

    torsoGroup.add(headGroup);

    // 3. BRAÇOS ARTICULADOS (Esquerdo = +X, Direito = -X quando frente = +Z)
    const rightForearmMat = isLucas
      ? new THREE.MeshStandardMaterial({ map: this.createTattooSkinTexture(skinHex, 'arm'), roughness: 0.68 })
      : shortsOrPantsMat;

    const buildArm = (isLeft) => {
      const sign = isLeft ? 1 : -1;
      const armGroup = new THREE.Group();
      armGroup.position.set(sign * 0.255, 0.46, 0);

      if (isLucas) {
        // Manga curta preta
        const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.068, 0.18, 10), shirtMat);
        sleeve.position.y = -0.08;
        sleeve.castShadow = true;
        armGroup.add(sleeve);

        // Bíceps / Cotovelo exposto
        const upperSkin = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.052, 0.12, 10), skinMat);
        upperSkin.position.y = -0.19;
        upperSkin.castShadow = true;
        armGroup.add(upperSkin);

        // Antebraço (tatuado no direito!)
        const forearmMat = isLeft ? skinMat : rightForearmMat;
        const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.038, 0.24, 12), forearmMat);
        forearm.position.set(0, -0.35, 0.035);
        forearm.rotation.x = -0.25;
        forearm.castShadow = true;
        armGroup.add(forearm);

        // Relógio esportivo preto no pulso esquerdo (exatamente como na foto do Lucas)
        if (isLeft) {
          const strap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.044, 0.044, 0.026, 12),
            new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.4 })
          );
          strap.position.set(0, -0.43, 0.055);
          strap.rotation.x = -0.25;
          armGroup.add(strap);

          const watchFace = new THREE.Mesh(
            new THREE.BoxGeometry(0.028, 0.034, 0.032),
            new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.2 })
          );
          watchFace.position.set(0.032, -0.43, 0.058);
          armGroup.add(watchFace);
        }
      } else {
        // Manga longa da jaqueta com 3 listras brancas externas
        const upperSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.058, 0.25, 12), shortsOrPantsMat);
        upperSleeve.rotation.y = isLeft ? 0 : Math.PI;
        upperSleeve.position.y = -0.11;
        upperSleeve.castShadow = true;
        armGroup.add(upperSleeve);

        const lowerSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.044, 0.25, 12), shortsOrPantsMat);
        lowerSleeve.rotation.y = isLeft ? 0 : Math.PI;
        lowerSleeve.position.set(0, -0.34, 0.03);
        lowerSleeve.rotation.x = -0.22;
        lowerSleeve.castShadow = true;
        armGroup.add(lowerSleeve);
      }

      // Mão
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), skinMat);
      hand.scale.set(0.85, 1.15, 0.95);
      hand.position.set(0, -0.48, 0.068);
      hand.castShadow = true;
      armGroup.add(hand);

      armGroup.rotation.z = sign * 0.14;
      armGroup.rotation.x = -0.15;
      torsoGroup.add(armGroup);
      return armGroup;
    };

    const leftArmGroup = buildArm(true);
    const rightArmGroup = buildArm(false);
    group.add(torsoGroup);

    // 4. PERNAS ARTICULADAS (Esquerda = +X, Direita = -X)
    const leftShinMat = isLucas
      ? new THREE.MeshStandardMaterial({ map: this.createTattooSkinTexture(skinHex, 'leg'), roughness: 0.68 })
      : shortsOrPantsMat;

    const buildLeg = (isLeft) => {
      const sign = isLeft ? 1 : -1;
      const legGroup = new THREE.Group();
      legGroup.position.set(sign * 0.112, 0.86, 0);

      if (isLucas) {
        // Perna do shorts preto solto na coxa
        const shortLeg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.098, 0.105, 0.25, 12),
          shortsOrPantsMat
        );
        shortLeg.position.y = -0.11;
        shortLeg.castShadow = true;
        legGroup.add(shortLeg);

        // Coxa inferior + joelho
        const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.068, 0.22, 12), skinMat);
        thigh.position.y = -0.32;
        thigh.castShadow = true;
        legGroup.add(thigh);

        // Canela/panturrilha (tatuada na perna esquerda, como na foto do Lucas!)
        const shinMat = isLeft ? leftShinMat : skinMat;
        const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.045, 0.39, 12), shinMat);
        shin.position.y = -0.61;
        shin.castShadow = true;
        legGroup.add(shin);

        // Pé descalço anatômico (sem tênis/chuteira!)
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.055, 0.21), skinMat);
        foot.position.set(0, -0.832, 0.048);
        foot.castShadow = true;
        legGroup.add(foot);
      } else {
        // Calça de agasalho preta com 3 listras brancas externas (Foto 2)
        const pantUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.078, 0.43, 12), shortsOrPantsMat);
        pantUpper.rotation.y = isLeft ? 0 : Math.PI;
        pantUpper.position.y = -0.20;
        pantUpper.castShadow = true;
        legGroup.add(pantUpper);

        const pantLower = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.056, 0.41, 12), shortsOrPantsMat);
        pantLower.rotation.y = isLeft ? 0 : Math.PI;
        pantLower.position.y = -0.60;
        pantLower.castShadow = true;
        legGroup.add(pantLower);

        // Emblema branco pequeno na coxa esquerda
        if (isLeft) {
          const crest = new THREE.Mesh(
            new THREE.PlaneGeometry(0.04, 0.03),
            new THREE.MeshBasicMaterial({ color: 0xf8fafc })
          );
          crest.position.set(0, -0.15, 0.092);
          legGroup.add(crest);
        }

        // Tênis esportivo preto com solado branco e 3 listras azuis (Foto 2)
        const shoeUpper = new THREE.Mesh(
          new THREE.BoxGeometry(0.096, 0.062, 0.22),
          new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 })
        );
        shoeUpper.position.set(0, -0.818, 0.05);
        shoeUpper.castShadow = true;
        legGroup.add(shoeUpper);

        const shoeSole = new THREE.Mesh(
          new THREE.BoxGeometry(0.10, 0.022, 0.228),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
        );
        shoeSole.position.set(0, -0.849, 0.05);
        legGroup.add(shoeSole);

        // 3 listras azuis no tênis
        const blueMat = new THREE.MeshBasicMaterial({ color: 0x2563eb });
        [-0.03, 0, 0.03].forEach(sz => {
          const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.102, 0.034, 0.012), blueMat);
          stripe.position.set(0, -0.818, 0.04 + sz);
          stripe.rotation.x = 0.25;
          legGroup.add(stripe);
        });
      }

      group.add(legGroup);
      return legGroup;
    };

    const leftLegGroup = buildLeg(true);
    const rightLegGroup = buildLeg(false);

    group.userData = {
      torsoGroup,
      torso,
      head: headGroup,
      leftArmGroup,
      rightArmGroup,
      leftLegGroup,
      rightLegGroup,
      walkCycle: 0,
      kickTimer: 0,
      kickSide: 'right'
    };

    return group;
  }

  buildCharacters() {
    this.playerMesh = this.createCharacter('lucas');
    this.playerPos = new THREE.Vector3(0, 0, CONFIG.tableLength / 2 + 0.85);
    this.playerMesh.position.copy(this.playerPos);
    this.scene.add(this.playerMesh);

    this.cpuMesh = this.createCharacter('player2');
    this.cpuPos = new THREE.Vector3(0, 0, -(CONFIG.tableLength / 2 + 0.85));
    this.cpuMesh.rotation.y = 0; // Face (+Z) voltada para a rede/jogador
    this.cpuMesh.position.copy(this.cpuPos);
    this.scene.add(this.cpuMesh);
  }

  setupEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', (e) => {
      if (this.listeningKeyAction) {
        e.preventDefault();
        e.stopPropagation();
        if (e.code === 'Escape') {
          this.listeningKeyAction = null;
          this.applySettingsToGame();
          return;
        }
        if (e.code === 'KeyP') {
          const st = document.getElementById('settings-status-text');
          if (st) st.innerText = '⚠️ A tecla [P] é reservada para Pausar.';
          return;
        }
        this.assignKeybind(this.listeningKeyAction, e.code);
        return;
      }

      if (e.code === 'KeyP') {
        const startOverlay = document.getElementById('start-overlay');
        const diffOverlay = document.getElementById('difficulty-overlay');
        const arenaOverlay = document.getElementById('arena-overlay');
        const settingsOverlay = document.getElementById('settings-overlay');
        const inMenu = (startOverlay && startOverlay.style.display !== 'none') ||
          (diffOverlay && diffOverlay.style.display === 'flex') ||
          (arenaOverlay && arenaOverlay.style.display === 'flex') ||
          (settingsOverlay && settingsOverlay.style.display === 'flex');
        if (!inMenu) {
          if (this.isPaused) this.resumeGame();
          else this.pauseGame();
        }
        return;
      }

      if (this.isPaused) return;
      this.keys[e.code] = true;

      if (e.code === this.settings.keybinds.serve) {
        this.handleServeAction();
      }

      if (e.code === this.settings.keybinds.control) {
        this.controlBufferedTime = 0.75;
        this.tryExecuteControl();
      }

      if (e.code === this.settings.keybinds.kick) {
        this.handlePlayerAction('kick');
      }

      if (e.code === 'KeyC') {
        this.activatePower();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    window.addEventListener('wheel', (e) => {
      this.cameraZoom += e.deltaY * 0.0022;
      this.cameraZoom = Math.max(1.2, Math.min(4.8, this.cameraZoom));
    }, { passive: true });

    const startBtn = document.getElementById('start-btn');
    const startOverlay = document.getElementById('start-overlay');
    const playModeOverlay = document.getElementById('play-mode-overlay');
    const diffOverlay = document.getElementById('difficulty-overlay');
    const arenaOverlay = document.getElementById('arena-overlay');
    const btnModeCareer = document.getElementById('btn-mode-career');
    const btnModeTraining = document.getElementById('btn-mode-training');
    const btnPlayModeBack = document.getElementById('btn-playmode-back');
    const btnDiffBack = document.getElementById('btn-diff-back');
    const btnArenaBack = document.getElementById('btn-arena-back');
    const btnAmador = document.getElementById('btn-diff-amador');
    const btnAvancado = document.getElementById('btn-diff-avancado');
    const btnTutorial = document.getElementById('btn-diff-tutorial');
    const btnTutorialExit = document.getElementById('btn-tutorial-exit');
    const btnGym = document.getElementById('btn-arena-gym');
    const btnBeach = document.getElementById('btn-arena-beach');
    const btnBackyard = document.getElementById('btn-arena-backyard');
    const btnAirplane = document.getElementById('btn-arena-airplane');
    const btnLegends = document.getElementById('btn-arena-legends');
    const btnStreet = document.getElementById('btn-arena-street');
    const btnOpenTrophyRoad = document.getElementById('btn-open-trophy-road');
    const btnTrophyRoadBack = document.getElementById('btn-trophy-road-back');
    const btnResultAgain = document.getElementById('btn-result-again');
    const btnResultMenu = document.getElementById('btn-result-menu');

    startBtn.addEventListener('click', () => {
      sounds.init();
      if (this.account && this.account.career && !this.account.career.trainingCompleted) {
        this.openMandatoryTraining();
        return;
      }
      startOverlay.style.display = 'none';
      this.refreshPlayModeOverlay();
      if (playModeOverlay) playModeOverlay.style.display = 'flex';
    });

    if (btnPlayModeBack) {
      btnPlayModeBack.addEventListener('click', () => {
        if (playModeOverlay) playModeOverlay.style.display = 'none';
        startOverlay.style.display = 'flex';
      });
    }

    if (btnModeCareer) {
      btnModeCareer.addEventListener('click', () => {
        sounds.init();
        if (playModeOverlay) playModeOverlay.style.display = 'none';
        this.startCareerMatch();
      });
    }

    if (btnModeTraining) {
      btnModeTraining.addEventListener('click', () => {
        sounds.init();
        this.gameMode = 'training';
        if (playModeOverlay) playModeOverlay.style.display = 'none';
        const diffTitle = document.getElementById('difficulty-title');
        const diffSub = document.getElementById('difficulty-subtitle');
        if (diffTitle) diffTitle.innerText = 'TREINO • ESCOLHA O NÍVEL';
        if (diffSub) diffSub.innerText = 'Selecione a dificuldade do treino (sem alterar seus troféus):';
        if (btnDiffBack) btnDiffBack.style.display = 'inline-block';
        diffOverlay.style.display = 'flex';
      });
    }

    if (btnDiffBack) {
      btnDiffBack.addEventListener('click', () => {
        diffOverlay.style.display = 'none';
        if (playModeOverlay) {
          this.refreshPlayModeOverlay();
          playModeOverlay.style.display = 'flex';
        } else {
          startOverlay.style.display = 'flex';
        }
      });
    }

    if (btnArenaBack) {
      btnArenaBack.addEventListener('click', () => {
        arenaOverlay.style.display = 'none';
        diffOverlay.style.display = 'flex';
      });
    }

    const selectDifficulty = (level) => {
      this.setDifficulty(level);
      diffOverlay.style.display = 'none';
      if (this.gameMode === 'mandatory_training') {
        this.startArenaMatch('backyard', 'mandatory_training', level);
        this.startInteractiveTutorial(false);
        return;
      }
      this.refreshTrainingArenaCards();
      arenaOverlay.style.display = 'flex';
    };

    const startWithArena = (arenaType) => {
      if (!this.isArenaPlayed(arenaType)) return;
      arenaOverlay.style.display = 'none';
      this.startArenaMatch(arenaType, 'training', this.difficulty);
    };

    btnAmador.addEventListener('click', () => selectDifficulty('amador'));
    btnAvancado.addEventListener('click', () => selectDifficulty('avancado'));
    if (btnTutorial) {
      btnTutorial.addEventListener('click', () => {
        diffOverlay.style.display = 'none';
        const mode = (this.gameMode === 'mandatory_training') ? 'mandatory_training' : 'training';
        this.startArenaMatch('backyard', mode, 'amador');
        this.startInteractiveTutorial(mode === 'training');
      });
    }
    if (btnTutorialExit) {
      btnTutorialExit.addEventListener('click', () => {
        this.stopInteractiveTutorial();
        if (this.tutorialStandalone) {
          this.isMatchActive = false;
          this.returnToMenu();
        }
      });
    }
    btnGym.addEventListener('click', () => startWithArena('gym'));
    btnBeach.addEventListener('click', () => startWithArena('beach'));
    if (btnBackyard) btnBackyard.addEventListener('click', () => startWithArena('backyard'));
    if (btnAirplane) btnAirplane.addEventListener('click', () => startWithArena('airplane'));
    if (btnLegends) btnLegends.addEventListener('click', () => startWithArena('legends'));
    if (btnStreet) btnStreet.addEventListener('click', () => startWithArena('street'));

    if (btnOpenTrophyRoad) {
      btnOpenTrophyRoad.addEventListener('click', () => {
        sounds.init();
        this.openTrophyRoad();
      });
    }
    if (btnTrophyRoadBack) {
      btnTrophyRoadBack.addEventListener('click', () => {
        const roadOverlay = document.getElementById('trophy-road-overlay');
        if (roadOverlay) roadOverlay.style.display = 'none';
        startOverlay.style.display = 'flex';
      });
    }
    if (btnResultAgain) {
      btnResultAgain.addEventListener('click', () => {
        sounds.init();
        const resultOverlay = document.getElementById('career-result-overlay');
        if (resultOverlay) resultOverlay.style.display = 'none';
        if (this.gameMode === 'mandatory_training') {
          this.startCareerMatch();
        } else if (this.gameMode === 'career') {
          this.startCareerMatch();
        } else {
          this.startArenaMatch(this.arena, 'training', this.difficulty);
        }
      });
    }
    if (btnResultMenu) {
      btnResultMenu.addEventListener('click', () => {
        const resultOverlay = document.getElementById('career-result-overlay');
        if (resultOverlay) resultOverlay.style.display = 'none';
        this.resetMatch();
        this.applyAccountToUI();
        startOverlay.style.display = 'flex';
      });
    }

    // Eventos Multiplayer Online
    const btnOpenMp = document.getElementById('btn-open-multiplayer');
    const mpOverlay = document.getElementById('multiplayer-overlay');
    const lobbyOverlay = document.getElementById('lobby-overlay');
    const btnMpBack = document.getElementById('btn-mp-back');
    const chipPublic = document.getElementById('chip-vis-public');
    const chipPrivate = document.getElementById('chip-vis-private');
    const chipGym = document.getElementById('chip-arena-gym');
    const chipBeach = document.getElementById('chip-arena-beach');
    const chipBackyard = document.getElementById('chip-arena-backyard');
    const chipAirplane = document.getElementById('chip-arena-airplane');
    const chipLegends = document.getElementById('chip-arena-legends');
    const chipStreet = document.getElementById('chip-arena-street');
    const btnCreateRoom = document.getElementById('btn-create-room');
    const btnJoinCode = document.getElementById('btn-join-code');
    const inputJoinCode = document.getElementById('mp-join-code');
    const btnRefreshRooms = document.getElementById('btn-refresh-rooms');
    const btnCopyCode = document.getElementById('btn-copy-code');
    const btnLobbyReady = document.getElementById('btn-lobby-ready');
    const btnLobbyStart = document.getElementById('btn-lobby-start');
    const btnLobbyLeave = document.getElementById('btn-lobby-leave');

    let selectedPublic = true;
    let selectedMpArena = 'backyard';
    this.selectedMpArena = selectedMpArena;

    if (btnOpenMp) {
      btnOpenMp.addEventListener('click', () => {
        sounds.init();
        startOverlay.style.display = 'none';
        if (mpOverlay) mpOverlay.style.display = 'flex';
        this.refreshMultiplayerArenaChips();
        this.multiplayer.setStatus('');
        this.multiplayer.connectDiscovery();
      });
    }
    if (btnMpBack) {
      btnMpBack.addEventListener('click', () => {
        if (mpOverlay) mpOverlay.style.display = 'none';
        startOverlay.style.display = 'flex';
      });
    }
    if (chipPublic && chipPrivate) {
      chipPublic.addEventListener('click', () => {
        selectedPublic = true;
        chipPublic.classList.add('selected');
        chipPrivate.classList.remove('selected');
      });
      chipPrivate.addEventListener('click', () => {
        selectedPublic = false;
        chipPrivate.classList.add('selected');
        chipPublic.classList.remove('selected');
      });
    }
    const arenaChips = [
      { el: chipBackyard, arena: 'backyard' },
      { el: chipBeach, arena: 'beach' },
      { el: chipStreet, arena: 'street' },
      { el: chipGym, arena: 'gym' },
      { el: chipAirplane, arena: 'airplane' },
      { el: chipLegends, arena: 'legends' }
    ].filter((item) => item.el);
    this.mpArenaChips = arenaChips;
    arenaChips.forEach(({ el, arena }) => {
      el.addEventListener('click', () => {
        if (!this.isArenaUnlocked(arena)) return;
        this.selectedMpArena = arena;
        selectedMpArena = arena;
        arenaChips.forEach((other) => other.el.classList.toggle('selected', other.el === el));
      });
    });
    if (btnCreateRoom) {
      btnCreateRoom.addEventListener('click', () => {
        const chosenArena = this.isArenaUnlocked(this.selectedMpArena) ? this.selectedMpArena : 'backyard';
        this.multiplayer.createRoom(selectedPublic, chosenArena);
      });
    }
    if (btnJoinCode && inputJoinCode) {
      btnJoinCode.addEventListener('click', () => {
        this.multiplayer.joinRoom(inputJoinCode.value);
      });
    }
    if (btnRefreshRooms) {
      btnRefreshRooms.addEventListener('click', () => {
        this.multiplayer.connectDiscovery();
        this.multiplayer.renderPublicRooms();
      });
    }
    if (btnCopyCode) {
      btnCopyCode.addEventListener('click', () => {
        const code = this.multiplayer.roomCode;
        if (code && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(() => {
            btnCopyCode.innerText = '✅ Copiado!';
            setTimeout(() => { btnCopyCode.innerText = '📋 Copiar'; }, 1500);
          }).catch(() => {});
        }
      });
    }
    if (btnLobbyReady) {
      btnLobbyReady.addEventListener('click', () => this.multiplayer.toggleReady());
    }
    if (btnLobbyStart) {
      btnLobbyStart.addEventListener('click', () => this.multiplayer.hostStartMatch());
    }
    if (btnLobbyLeave) {
      btnLobbyLeave.addEventListener('click', () => {
        this.multiplayer.leaveRoom();
        if (lobbyOverlay) lobbyOverlay.style.display = 'none';
        if (mpOverlay) mpOverlay.style.display = 'flex';
        this.multiplayer.connectDiscovery();
      });
    }

    const pauseBtn = document.getElementById('pause-btn');
    const btnPauseResume = document.getElementById('btn-pause-resume');
    const btnPauseMenu = document.getElementById('btn-pause-menu');

    if (pauseBtn) {
      pauseBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.pauseGame();
      }, { passive: false });
      pauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.pauseGame();
      });
    }
    if (btnPauseResume) {
      btnPauseResume.addEventListener('click', () => this.resumeGame());
    }
    if (btnPauseMenu) {
      btnPauseMenu.addEventListener('click', () => this.returnToMenu());
    }

    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = (document.pointerLockElement === this.canvas);
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isPointerLocked) return;
      const sensitivity = 0.0022;
      this.mouseLook.yaw -= e.movementX * sensitivity;
      this.mouseLook.pitch -= e.movementY * sensitivity;
      this.mouseLook.pitch = Math.max(-0.35, Math.min(0.65, this.mouseLook.pitch));
    });

    this.setupMobileControls();
  }

  setupMobileControls() {
    const mobileControls = document.getElementById('mobile-controls');
    const joystickZone = document.getElementById('joystick-zone');
    const joystickKnob = document.getElementById('joystick-knob');
    const btnServe = document.getElementById('btn-touch-serve');
    const btnControl = document.getElementById('btn-touch-control');
    const btnKick = document.getElementById('btn-touch-kick');

    if (!joystickZone || !joystickKnob) return;

    const maxRadius = 38;
    let joystickTouchId = null;

    const updateJoystickFromTouch = (touch) => {
      const rect = joystickZone.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      let dx = touch.clientX - centerX;
      let dy = touch.clientY - centerY;
      const dist = Math.hypot(dx, dy);
      if (dist > maxRadius) {
        dx = (dx / dist) * maxRadius;
        dy = (dy / dist) * maxRadius;
      }
      joystickKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      this.joystickInput.x = dx / maxRadius;
      this.joystickInput.y = -dy / maxRadius;
    };

    const resetJoystick = () => {
      joystickTouchId = null;
      joystickKnob.style.transform = 'translate(-50%, -50%)';
      this.joystickInput.x = 0;
      this.joystickInput.y = 0;
    };

    joystickZone.addEventListener('touchstart', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (joystickTouchId !== null) return;
      const touch = e.changedTouches[0];
      joystickTouchId = touch.identifier;
      updateJoystickFromTouch(touch);
    }, { passive: false });

    joystickZone.addEventListener('touchmove', (e) => {
      e.preventDefault();
      e.stopPropagation();
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === joystickTouchId) {
          updateJoystickFromTouch(e.changedTouches[i]);
          break;
        }
      }
    }, { passive: false });

    const onJoystickEnd = (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === joystickTouchId) {
          resetJoystick();
          break;
        }
      }
    };
    joystickZone.addEventListener('touchend', onJoystickEnd);
    joystickZone.addEventListener('touchcancel', onJoystickEnd);

    const bindActionButton = (btn, handler) => {
      if (!btn) return;
      btn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        e.stopPropagation();
        sounds.init();
        btn.classList.add('active');
        handler();
      }, { passive: false });
      const clearActive = () => btn.classList.remove('active');
      btn.addEventListener('touchend', clearActive);
      btn.addEventListener('touchcancel', clearActive);
    };

    bindActionButton(btnServe, () => this.handleServeAction());
    bindActionButton(btnControl, () => {
      this.controlBufferedTime = 0.75;
      this.tryExecuteControl();
    });
    bindActionButton(btnKick, () => this.handlePlayerAction('kick'));

    // Arrastar na área livre do canvas para girar câmera + pinça para zoom
    let camTouchId = null;
    let lastCamX = 0;
    let lastCamY = 0;
    let pinchStartDist = 0;
    let pinchStartZoom = this.cameraZoom;

    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (!this.isTouchDevice) {
        this.isTouchDevice = true;
        const arenaOverlay = document.getElementById('arena-overlay');
        if (mobileControls && (!arenaOverlay || arenaOverlay.style.display === 'none')) {
          mobileControls.classList.add('visible');
        }
      }
      if (e.touches.length === 2) {
        camTouchId = null;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchStartZoom = this.cameraZoom;
      } else if (e.changedTouches.length > 0 && camTouchId === null) {
        const touch = e.changedTouches[0];
        camTouchId = touch.identifier;
        lastCamX = touch.clientX;
        lastCamY = touch.clientY;
      }
    }, { passive: false });

    this.canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (e.touches.length === 2 && pinchStartDist > 0) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const delta = (pinchStartDist - dist) * 0.008;
        this.cameraZoom = Math.max(1.2, Math.min(4.8, pinchStartZoom + delta));
        return;
      }
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === camTouchId) {
          const dx = t.clientX - lastCamX;
          const dy = t.clientY - lastCamY;
          lastCamX = t.clientX;
          lastCamY = t.clientY;
          const sensitivity = 0.0055;
          this.mouseLook.yaw -= dx * sensitivity;
          this.mouseLook.pitch -= dy * sensitivity;
          this.mouseLook.pitch = Math.max(-0.35, Math.min(0.65, this.mouseLook.pitch));
          break;
        }
      }
    }, { passive: false });

    const onCamTouchEnd = (e) => {
      if (e.touches.length < 2) pinchStartDist = 0;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === camTouchId) {
          camTouchId = null;
          break;
        }
      }
    };
    this.canvas.addEventListener('touchend', onCamTouchEnd);
    this.canvas.addEventListener('touchcancel', onCamTouchEnd);
  }

  resetRound(serverSide = 'player') {
    this.roundOver = false;
    this.server = serverSide;
    this.sideWithBall = serverSide;
    this.touches = 0;
    this.tableBouncesThisTurn = 0;
    this.lastBouncedSide = null;
    this.lastHitter = serverSide;
    this.isWaitingServe = true;
    this.controlBufferedTime = 0;
    this.updateHUD();

    const tableHalf = CONFIG.tableLength / 2;

    if (serverSide === 'player') {
      this.playerPos.set(0, 0, tableHalf + 0.85);
      this.ball.position.set(this.playerPos.x, 1.1, this.playerPos.z - 0.5);
      this.ballVel.set(0, 0, 0);
    } else {
      this.cpuPos.set(0, 0, -(tableHalf + 0.85));
      this.ball.position.set(this.cpuPos.x, 1.1, this.cpuPos.z + 0.5);
      this.ballVel.set(0, 0, 0);
      if (!this.isOnline) {
        setTimeout(() => {
          if (this.server === 'cpu' && !this.roundOver && this.isWaitingServe && !this.isOnline) {
            this.cpuServe();
          }
        }, 1400);
      }
    }
  }

  handleServeAction() {
    if (this.isOnline && this.onlineRole === 'guest') {
      if (!this.roundOver && this.isWaitingServe && this.server === 'cpu') {
        this.multiplayer.send({
          type: 'action',
          kind: 'serve',
          aimYaw: this.mouseLook.yaw,
          pos: { x: this.cpuPos.x, z: this.cpuPos.z }
        });
      }
      return;
    }

    if (this.roundOver || !this.isWaitingServe || this.server !== 'player') return;

    this.isWaitingServe = false;
    this.touches = 1;
    this.lastHitter = 'player';
    this.sideWithBall = 'cpu';
    this.tableBouncesThisTurn = 0;
    this.lastBouncedSide = null;

    const aimDir = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.mouseLook.yaw);
    const targetZ = -1.0 + Math.min(0.3, Math.max(-0.5, aimDir.z));
    const targetX = Math.max(-0.75, Math.min(0.75, aimDir.x * 2.2));
    const targetY = this.getTableHeightAtZ(targetZ) || 0.76;

    this.launchBallToTarget(this.ball.position, new THREE.Vector3(targetX, targetY, targetZ), 0.84);

    sounds.playKick();
    this.playerMesh.userData.kickTimer = 0.35;
    this.playerMesh.userData.kickSide = 'right';
    if (this.isOnline) {
      this.multiplayer.send({ type: 'event', kind: 'sound', sound: 'kick', who: 'player', kickSide: 'right' });
    }
    this.updateHUD();
    if (this.tutorialActive && this.tutorialStep === 1) {
      this.advanceTutorialStep(2);
    }
  }

  cpuServe() {
    this.isWaitingServe = false;
    this.touches = 1;
    this.lastHitter = 'cpu';
    this.sideWithBall = 'player';
    this.tableBouncesThisTurn = 0;
    this.lastBouncedSide = null;

    const ai = window.CareerSystem
      ? CareerSystem.getAiParamsForDifficulty(this.difficulty)
      : { serveFlight: (this.difficulty === 'amador') ? 1.08 : 0.86 };
    const flightTime = ai.serveFlight;
    const targetX = (Math.random() - 0.5) * (CONFIG.tableWidth * 0.6);
    const targetZ = 0.9 + Math.random() * 0.5;
    const targetY = this.getTableHeightAtZ(targetZ) || 0.76;

    this.launchBallToTarget(this.ball.position, new THREE.Vector3(targetX, targetY, targetZ), flightTime);
    sounds.playKick();
    this.cpuMesh.userData.kickTimer = 0.35;
    this.cpuMesh.userData.kickSide = 'right';
    this.updateHUD();
    if (this.tutorialActive && this.tutorialStep === 1) {
      this.advanceTutorialStep(2);
    }
  }

  tryExecuteControl() {
    if (this.roundOver) return false;

    if (this.isOnline && this.onlineRole === 'guest') {
      if (this.isWaitingServe && this.server === 'cpu') {
        this.handleServeAction();
        return true;
      }
      const dist = this.cpuPos.distanceTo(new THREE.Vector3(this.ball.position.x, 0, this.ball.position.z));
      if (this.ball.position.z < -0.05 && dist < 1.65 && this.ball.position.y < 2.8 && this.ball.position.y > 0.05) {
        this.controlBufferedTime = 0;
        this.multiplayer.send({
          type: 'action',
          kind: 'control',
          aimYaw: this.mouseLook.yaw,
          pos: { x: this.cpuPos.x, z: this.cpuPos.z }
        });
        return true;
      }
      return false;
    }

    if (this.isWaitingServe && this.server === 'player') {
      this.handleServeAction();
      return true;
    }

    const ballX = this.ball.position.x;
    const ballY = this.ball.position.y;
    const ballZ = this.ball.position.z;

    // A bola PRECISA estar no lado do jogador (z > 0) para poder ajeitar
    const ballOnPlayerSide = ballZ > 0.05;

    // Distância horizontal real entre jogador e bola
    const distToBall = this.playerPos.distanceTo(new THREE.Vector3(ballX, 0, ballZ));

    // Alcance curto: só pega a bola se estiver MUITO próximo (máx 1.4m)
    // Isso evita o problema de pegar tudo do meio da quadra
    const inReach = distToBall < 1.4 &&
                    ballY < 2.8 &&
                    ballY > 0.05 &&
                    ballOnPlayerSide;

    if (!inReach) return false;

    if (this.touches >= CONFIG.maxTouches) {
      return false;
    }

    this.controlBufferedTime = 0;
    this.touches++;
    this.sideWithBall = 'player';
    this.lastHitter = 'player';
    this.tableBouncesThisTurn = 0;

    this.ball.position.x = this.playerPos.x * 0.8 + this.ball.position.x * 0.2;
    this.ball.position.z = this.playerPos.z - 0.5;
    this.ball.position.y = Math.max(0.9, Math.min(1.4, this.ball.position.y));

    this.ballVel.set(0, 5.4, -0.1);

    this.controlRing.position.set(this.ball.position.x, this.ball.position.y, this.ball.position.z);
    this.controlRing.material.opacity = 0.85;
    this.controlRing.scale.set(1, 1, 1);

    sounds.playControl();
    this.playerMesh.userData.kickTimer = 0.30;
    this.playerMesh.userData.kickSide = 'left';
    if (this.isOnline) {
      this.multiplayer.send({
        type: 'event',
        kind: 'control',
        who: 'player',
        ringPos: { x: this.ball.position.x, y: this.ball.position.y, z: this.ball.position.z }
      });
    }
    this.updateHUD();
    if (this.tutorialActive && this.tutorialStep === 2) {
      this.advanceTutorialStep(3);
    }
    return true;
  }

  handlePlayerAction(type) {
    if (this.roundOver) return;

    if (this.isOnline && this.onlineRole === 'guest') {
      if (this.isWaitingServe && this.server === 'cpu') {
        this.handleServeAction();
        return;
      }
      const dist = this.cpuPos.distanceTo(new THREE.Vector3(this.ball.position.x, 0, this.ball.position.z));
      if (this.ball.position.z < 0.0 && dist < 1.85 && this.ball.position.y < 2.8 && this.ball.position.y > 0.05) {
        this.multiplayer.send({
          type: 'action',
          kind: type,
          aimYaw: this.mouseLook.yaw,
          pos: { x: this.cpuPos.x, z: this.cpuPos.z }
        });
      }
      return;
    }

    if (this.isWaitingServe && this.server === 'player') {
      this.handleServeAction();
      return;
    }

    const ballX = this.ball.position.x;
    const ballY = this.ball.position.y;
    const ballZ = this.ball.position.z;

    // Chute também exige que a bola esteja do lado do jogador (z > 0)
    // e bem perto dele (máx 1.6m horizontal)
    const distToBall = this.playerPos.distanceTo(new THREE.Vector3(ballX, 0, ballZ));
    const ballOnPlayerSide = ballZ > 0.0;
    const inReach = distToBall < 1.6 && ballY < 2.8 && ballY > 0.05 && ballOnPlayerSide;

    if (!inReach) return;

    if (type === 'kick') {
      this.touches++;
      this.lastHitter = 'player';
      this.sideWithBall = 'cpu';
      this.tableBouncesThisTurn = 0;
      this.lastBouncedSide = null;

      const aimDir = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.mouseLook.yaw);
      let targetZ = -1.1 + Math.min(0.4, Math.max(-0.55, aimDir.z));
      const targetX = Math.max(-0.8, Math.min(0.8, aimDir.x * 2.4));
      let flightDuration = 0.76;
      let usedPower = null;

      if (!this.isOnline && this.gameMode === 'career' && this.armedPower) {
        usedPower = this.armedPower;
        this.armedPower = null;
        if (usedPower === 'rocket') {
          flightDuration = (window.POWERS_CONFIG && POWERS_CONFIG.powers.rocket.flightTime) || 0.34;
          targetZ = -(CONFIG.tableLength / 2) + 0.45;
          this.ballTrailType = 'fire';
          this.ballTrailTimer = 0.9;
        } else if (usedPower === 'stratospheric') {
          flightDuration = (window.POWERS_CONFIG && POWERS_CONFIG.powers.stratospheric.flightTime) || 2.05;
          targetZ = -(CONFIG.tableLength / 2) + 0.35;
          this.ballTrailType = 'wind';
          this.ballTrailTimer = 2.2;
        }
        this.updatePowerUI();
      }

      const targetY = this.getTableHeightAtZ(targetZ) || 0.76;
      this.launchBallToTarget(this.ball.position, new THREE.Vector3(targetX, targetY, targetZ), flightDuration);

      if (usedPower === 'rocket') {
        sounds.playRocketKick();
        this.spawnPowerParticles(this.ball.position, 0xf97316, 18, 3.8);
      } else if (usedPower === 'stratospheric') {
        sounds.playStratosphericKick();
        this.spawnPowerParticles(this.ball.position, 0x38bdf8, 18, 3.2);
      } else {
        sounds.playKick();
      }
      this.playerMesh.userData.kickTimer = 0.35;
      this.playerMesh.userData.kickSide = 'right';
      if (this.isOnline) {
        this.multiplayer.send({ type: 'event', kind: 'sound', sound: 'kick', who: 'player', kickSide: 'right' });
      }
      this.updateHUD();
      if (this.tutorialActive && this.tutorialStep === 3) {
        this.completeInteractiveTutorial();
      }
    }
  }

  launchBallToTarget(start, target, time) {
    const vx = (target.x - start.x) / time;
    const vz = (target.z - start.z) / time;
    const vy = (target.y - start.y + 0.5 * CONFIG.gravity * time * time) / time;
    this.ballVel.set(vx, vy, vz);
  }

  animateCharacterLimbs(charMesh, dt, isMoving) {
    const data = charMesh.userData;
    if (!data || !data.leftLegGroup) return;

    const walkAngle = isMoving ? Math.sin(data.walkCycle) * 0.45 : 0;
    data.leftLegGroup.rotation.x += (walkAngle - data.leftLegGroup.rotation.x) * Math.min(1, dt * 14);
    data.rightLegGroup.rotation.x += (-walkAngle - data.rightLegGroup.rotation.x) * Math.min(1, dt * 14);

    if (data.leftArmGroup && data.rightArmGroup) {
      const armSwing = isMoving ? Math.sin(data.walkCycle) * 0.35 : 0;
      data.leftArmGroup.rotation.x += (-0.18 - armSwing - data.leftArmGroup.rotation.x) * Math.min(1, dt * 12);
      data.rightArmGroup.rotation.x += (-0.18 + armSwing - data.rightArmGroup.rotation.x) * Math.min(1, dt * 12);
      data.leftArmGroup.rotation.z += (0.14 - data.leftArmGroup.rotation.z) * Math.min(1, dt * 12);
      data.rightArmGroup.rotation.z += (-0.14 - data.rightArmGroup.rotation.z) * Math.min(1, dt * 12);
    }

    if (data.torsoGroup) {
      data.torsoGroup.rotation.x += (0 - data.torsoGroup.rotation.x) * Math.min(1, dt * 12);
    }

    if (data.kickTimer > 0) {
      data.kickTimer -= dt;
      if (data.kickSide === 'left') {
        // Pose inspirada na foto do Lucas controlando a bola com o pé esquerdo
        data.leftLegGroup.rotation.x = -1.22;
        if (data.rightArmGroup) {
          data.rightArmGroup.rotation.z = -0.58;
          data.rightArmGroup.rotation.x = -0.45;
        }
        if (data.leftArmGroup) {
          data.leftArmGroup.rotation.x = -0.82;
          data.leftArmGroup.rotation.z = 0.22;
        }
        if (data.torsoGroup) data.torsoGroup.rotation.x = -0.14;
      } else {
        // Chute com a perna direita
        data.rightLegGroup.rotation.x = -1.25;
        if (data.leftArmGroup) {
          data.leftArmGroup.rotation.z = 0.52;
          data.leftArmGroup.rotation.x = -0.45;
        }
        if (data.torsoGroup) data.torsoGroup.rotation.x = -0.12;
      }
    }
  }

  updateCPU(dt) {
    if (this.isWaitingServe && this.server === 'cpu') {
      this.cpuMesh.position.copy(this.cpuPos);
      this.cpuMesh.rotation.y = 0;
      this.animateCharacterLimbs(this.cpuMesh, dt, false);
      return;
    }

    const ai = window.CareerSystem
      ? CareerSystem.getAiParamsForDifficulty(this.difficulty)
      : {
          cpuSpeed: (this.difficulty === 'amador') ? 2.9 : 4.4,
          errorChance: (this.difficulty === 'amador') ? 0.28 : 0.08,
          spread: (this.difficulty === 'amador') ? 0.5 : 0.8,
          flightMin: (this.difficulty === 'amador') ? 0.95 : 0.72,
          flightVar: (this.difficulty === 'amador') ? 0.15 : 0.1,
          reactionFactor: (this.difficulty === 'amador') ? 0.85 : 0.94,
          interceptAggression: (this.difficulty === 'amador') ? 0.82 : 1.0
        };
    const cpuSpeed = ai.cpuSpeed;
    const tableHalf = CONFIG.tableLength / 2;

    // --- POSICIONAMENTO DO CPU ---
    // O CPU fica SEMPRE no seu lado (z negativo).
    // Ele só se move lateralmente para acompanhar o X da bola
    // quando a bola está vindo para o lado dele.

    // X: seguir o X da bola conforme nível de reação (não espelha o jogador)
    const targetX = Math.max(-2.8, Math.min(2.8, this.ball.position.x * ai.reactionFactor));

    // Z: posição padrão atrás da mesa no lado negativo
    // Avança para interceptar SOMENTE se a bola estiver vindo para o lado dele (z < 0, vel.z < 0)
    let targetZ = -(tableHalf + 0.85);
    const ballComingToCpuSide = this.ball.position.z < 0 && this.ballVel.z < 0;
    if (ballComingToCpuSide) {
      // Interceptar: aproxima-se do ponto onde a bola vai chegar, mas sem cruzar a mesa
      const rawIntercept = this.ball.position.z - (0.65 - (ai.interceptAggression - 0.65) * 0.35);
      const interceptZ = Math.max(-(tableHalf + 1.5), Math.min(-(tableHalf + 0.3), rawIntercept));
      targetZ = interceptZ;
    }

    const moveDirX = targetX - this.cpuPos.x;
    const moveDirZ = targetZ - this.cpuPos.z;
    const dist = Math.hypot(moveDirX, moveDirZ);

    const isCpuMoving = dist > 0.05;
    if (isCpuMoving) {
      const step = Math.min(dist, cpuSpeed * dt);
      this.cpuPos.x += (moveDirX / dist) * step;
      this.cpuPos.z += (moveDirZ / dist) * step;
      this.cpuMesh.userData.walkCycle += dt * 10;
    }

    // Limites de colisão do CPU — nunca entra na mesa (z > -tableHalf - 0.4)
    const cpuMinZ = -(tableHalf + 0.35);  // nunca passa para cima da mesa
    const cpuMaxZ = -(tableHalf + 2.0);   // não recua demais
    const tableLimitX = CONFIG.tableWidth / 2 + 0.4;

    if (Math.abs(this.cpuPos.x) < tableLimitX) {
      this.cpuPos.z = Math.min(cpuMinZ, this.cpuPos.z);
    } else {
      this.cpuPos.z = Math.min(-0.5, this.cpuPos.z);
    }
    this.cpuPos.z = Math.max(cpuMaxZ, this.cpuPos.z);
    this.cpuPos.x = Math.max(-4.5, Math.min(4.5, this.cpuPos.x));
    this.cpuMesh.position.copy(this.cpuPos);
    this.cpuMesh.rotation.y = Math.atan2(this.ball.position.x - this.cpuPos.x, Math.max(1.5, this.ball.position.z - this.cpuPos.z)) * 0.45;
    this.animateCharacterLimbs(this.cpuMesh, dt, isCpuMoving);

    // --- LÓGICA DE REBATER A BOLA ---
    // CPU só age quando a bola está NO SEU LADO (z < 0) e o CPU tem a vez
    const distToBall = this.cpuPos.distanceTo(new THREE.Vector3(this.ball.position.x, 0, this.ball.position.z));
    const ballInPlayOnCpuSide = this.ball.position.z < -0.1 &&
                                this.ball.position.y < 2.5 &&
                                this.ball.position.y > 0.15;

    if (distToBall < 1.6 && ballInPlayOnCpuSide && this.sideWithBall === 'cpu' && !this.roundOver) {
      // Erro calibrado pelo nível de dificuldade da arena/treino
      if (Math.random() < ai.errorChance) {
        this.touches++;
        this.sideWithBall = 'player';
        this.lastHitter = 'cpu';
        this.tableBouncesThisTurn = 0;
        this.lastBouncedSide = null;
        if (Math.random() < 0.5) {
          this.launchBallToTarget(this.ball.position, new THREE.Vector3(0, 0.75, 0), 0.7);
        } else {
          const outX = (Math.random() < 0.5 ? -1 : 1) * (CONFIG.tableWidth / 2 + 0.5);
          this.launchBallToTarget(this.ball.position, new THREE.Vector3(outX, 0.4, 1.2), 0.8);
        }
        sounds.playKick();
        this.cpuMesh.userData.kickTimer = 0.35;
        this.updateHUD();
        return;
      }

      // Chute normal — envia para o lado positivo (lado do jogador)
      this.touches++;
      this.sideWithBall = 'player';
      this.lastHitter = 'cpu';
      this.tableBouncesThisTurn = 0;
      this.lastBouncedSide = null;

      const spread = ai.spread;
      const rndX = (Math.random() - 0.5) * (CONFIG.tableWidth * spread);
      // Alvo sempre no lado POSITIVO (lado do jogador)
      const rndZ = 0.7 + Math.random() * 1.1;
      const rndY = this.getTableHeightAtZ(rndZ) || 0.76;

      const flightDuration = ai.flightMin + Math.random() * ai.flightVar;
      this.launchBallToTarget(this.ball.position, new THREE.Vector3(rndX, rndY, rndZ), flightDuration);

      sounds.playKick();
      this.cpuMesh.userData.kickTimer = 0.35;
      this.updateHUD();
      if (this.tutorialActive && this.tutorialStep === 3) {
        this.completeInteractiveTutorial();
      }
    }
  }

  scorePoint(winner, reason) {
    if (this.roundOver) return;
    if (this.isOnline && this.onlineRole === 'guest') return;
    this.roundOver = true;

    this.refereePointTo(winner);

    const p1Label = this.isOnline ? this.onlineHostName.toUpperCase() : this.getPlayerNick().toUpperCase();
    const p2Label = this.isOnline ? this.onlineGuestName.toUpperCase() : 'PLAYER2';
    const prefix = (this.arena === 'gym') ? 'Juiz confirmou: ' : '';
    if (winner === 'player') {
      this.scorePlayer++;
      if (!this.isOnline && this.account) {
        this.account.stats.totalPointsScored++;
      }
      sounds.playPointCheer();
      this.showBanner(`PONTO DE ${p1Label}! ⚽`, `👉 ${prefix}${reason}`);
    } else {
      this.scoreCpu++;
      if (this.isOnline) sounds.playPointCheer();
      this.showBanner(`PONTO DE ${p2Label}! ⚽`, `👈 ${prefix}${reason}`);
    }

    if (this.isOnline && this.onlineRole === 'host') {
      this.multiplayer.send({
        type: 'event',
        kind: 'point',
        winner,
        reason,
        sp: this.scorePlayer,
        sc: this.scoreCpu
      });
    }

    this.updateHUD();

    if (this.scorePlayer >= CONFIG.winningPoints && (this.scorePlayer - this.scoreCpu) >= 2) {
      if (!this.isOnline) {
        this.handleOfflineMatchEnd(true, p1Label, p2Label);
        return;
      }
      setTimeout(() => {
        this.showBanner(`🏆 ${p1Label} É O CAMPEÃO! 🥇`, 'Parabéns pela vitória espetacular!');
        setTimeout(() => {
          this.resetMatch();
        }, 4000);
      }, 1900);
      return;
    }
    if (this.scoreCpu >= CONFIG.winningPoints && (this.scoreCpu - this.scorePlayer) >= 2) {
      if (!this.isOnline) {
        this.handleOfflineMatchEnd(false, p1Label, p2Label);
        return;
      }
      setTimeout(() => {
        this.showBanner(`🏆 ${p2Label} VENCEU!`, 'Grande partida online!');
        setTimeout(() => {
          this.resetMatch();
        }, 4000);
      }, 1900);
      return;
    }

    if (!this.isOnline) {
      this.saveProgress();
    }

    const totalPoints = this.scorePlayer + this.scoreCpu;
    const nextServer = (Math.floor(totalPoints / 2) % 2 === 0) ? 'player' : 'cpu';

    setTimeout(() => {
      this.resetRound(nextServer);
    }, 2400);
  }

  resetMatch() {
    this.scorePlayer = 0;
    this.scoreCpu = 0;
    this.resetRound('player');
  }

  updatePhysics(dt) {
    if (this.roundOver) return;

    if (this.controlRing && this.controlRing.material.opacity > 0) {
      this.controlRing.material.opacity -= dt * 2.2;
      this.controlRing.scale.addScalar(dt * 3.5);
    }

    if (this.celebrationIntensity > 0) {
      this.celebrationIntensity -= dt * 0.7;
    }

    if (this.isWaitingServe) {
      if (this.server === 'player') {
        this.ball.position.set(this.playerPos.x, 1.1 + Math.sin(Date.now() * 0.005) * 0.05, this.playerPos.z - 0.5);
      } else {
        this.ball.position.set(this.cpuPos.x, 1.1 + Math.sin(Date.now() * 0.005) * 0.05, this.cpuPos.z + 0.5);
      }
      this.ballShadow.position.set(this.ball.position.x, 0.015, this.ball.position.z);
      return;
    }

    if (this.controlBufferedTime > 0) {
      this.controlBufferedTime -= dt;
      if (this.tryExecuteControl()) {
        return;
      }
    }

    this.ballVel.y -= CONFIG.gravity * dt;

    this.ball.position.x += this.ballVel.x * dt;
    this.ball.position.y += this.ballVel.y * dt;
    this.ball.position.z += this.ballVel.z * dt;

    this.ball.rotation.x += this.ballVel.z * dt * 3.5;
    this.ball.rotation.z -= this.ballVel.x * dt * 3.5;

    this.ballShadow.position.x = this.ball.position.x;
    this.ballShadow.position.z = this.ball.position.z;
    const currentTableY = this.getTableHeightAtZ(this.ball.position.z);
    const surfaceY = (currentTableY !== null && Math.abs(this.ball.position.x) <= CONFIG.tableWidth / 2) 
      ? currentTableY 
      : 0.01;
    this.ballShadow.position.y = surfaceY + 0.006;

    // Colisão com a Rede
    const prevZ = this.ball.position.z - this.ballVel.z * dt;
    if ((prevZ > 0 && this.ball.position.z <= 0.04) || (prevZ < 0 && this.ball.position.z >= -0.04)) {
      if (Math.abs(this.ball.position.x) <= CONFIG.tableWidth / 2) {
        if (this.ball.position.y <= CONFIG.tableHeightCenter + CONFIG.netHeight + 0.05) {
          this.ballVel.z *= -0.3;
          this.ballVel.x *= 0.5;
          this.ballVel.y = Math.max(1.6, this.ballVel.y * 0.4);
          sounds.playTableBounce();
        }
      }
    }

    // Colisão com o Tampo da Mesa Curvada Ampliada
    const bx = this.ball.position.x;
    const bz = this.ball.position.z;
    const by = this.ball.position.y;
    const inTableX = Math.abs(bx) <= CONFIG.tableWidth / 2;
    const inTableZ = Math.abs(bz) <= CONFIG.tableLength / 2;

    if (inTableX && inTableZ) {
      const tableY = this.getTableHeightAtZ(bz);
      if (tableY !== null && by <= tableY + CONFIG.ballRadius) {
        this.ball.position.y = tableY + CONFIG.ballRadius;
        const normal = this.getTableNormalAtZ(bz);
        const dot = this.ballVel.dot(normal);

        if (dot < 0) {
          const elasticity = 0.83;
          this.ballVel.sub(normal.clone().multiplyScalar((1 + elasticity) * dot));
          sounds.playTableBounce();

          const bounceSide = bz > 0 ? 'player' : 'cpu';
          this.tableBouncesThisTurn++;

          if (this.lastHitter === 'player') {
            if (bounceSide === 'player' && this.tableBouncesThisTurn === 1) {
              this.scorePoint('cpu', 'A bola bateu no seu próprio lado da mesa');
              return;
            }
          } else {
            if (bounceSide === 'cpu' && this.tableBouncesThisTurn === 1) {
              this.scorePoint('player', 'Adversário bateu no próprio lado da mesa');
              return;
            }
          }

          if (this.tableBouncesThisTurn > 1 && this.lastBouncedSide === bounceSide) {
            if (bounceSide === 'player') {
              this.scorePoint('cpu', 'A bola pingou duas vezes no seu lado');
            } else {
              this.scorePoint('player', 'A bola pingou duas vezes na mesa rival');
            }
            return;
          }

          this.lastBouncedSide = bounceSide;
        }
      }
    }

    // Colisão com o Chão
    if (this.ball.position.y <= CONFIG.ballRadius) {
      this.ball.position.y = CONFIG.ballRadius;
      this.ballVel.set(0, 0, 0);

      if (this.lastBouncedSide === null) {
        if (this.lastHitter === 'player') {
          this.scorePoint('cpu', 'Bola para fora! Não tocou na mesa');
        } else {
          this.scorePoint('player', 'Bola para fora do adversário!');
        }
      } else {
        if (this.lastBouncedSide === 'cpu') {
          this.scorePoint('player', 'Ponto! A bola pingou na mesa adversária e caiu');
        } else {
          this.scorePoint('cpu', 'A bola pingou no seu lado e caiu no chão');
        }
      }
    }
  }

  updatePlayer(dt) {
    const isGuest = this.isOnline && this.onlineRole === 'guest';
    const activePos = isGuest ? this.cpuPos : this.playerPos;
    const activeMesh = isGuest ? this.cpuMesh : this.playerMesh;

    const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.mouseLook.yaw);
    const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.mouseLook.yaw);

    const moveInput = new THREE.Vector3(0, 0, 0);
    if (this.keys['ArrowUp'] || this.keys['KeyW']) moveInput.add(forward);
    if (this.keys['ArrowDown'] || this.keys['KeyS']) moveInput.sub(forward);
    if (this.keys['ArrowLeft'] || this.keys['KeyA']) moveInput.sub(right);
    if (this.keys['ArrowRight'] || this.keys['KeyD']) moveInput.add(right);

    if (Math.abs(this.joystickInput.x) > 0.05 || Math.abs(this.joystickInput.y) > 0.05) {
      moveInput.addScaledVector(right, this.joystickInput.x);
      moveInput.addScaledVector(forward, this.joystickInput.y);
    }

    const moveMag = Math.min(1, moveInput.length());
    const isPlayerMoving = moveMag > 0.01;
    if (isPlayerMoving) {
      moveInput.normalize();
      activePos.addScaledVector(moveInput, CONFIG.playerSpeed * moveMag * dt);
      activeMesh.userData.walkCycle += dt * (11 * moveMag);
      if (!isGuest && this.tutorialActive && this.tutorialStep === 0) {
        this.tutorialMoveTime += dt;
        if (this.tutorialMoveTime >= 0.85) {
          this.advanceTutorialStep(1);
        }
      }
    }

    const tableLimitZ = CONFIG.tableLength / 2 + 0.4;
    const tableLimitX = CONFIG.tableWidth / 2 + 0.4;

    if (isGuest) {
      if (Math.abs(activePos.x) < tableLimitX) {
        activePos.z = Math.min(-tableLimitZ, activePos.z);
      } else {
        activePos.z = Math.min(-0.2, activePos.z);
      }
      activePos.z = Math.max(-8.0, activePos.z);
    } else {
      if (Math.abs(activePos.x) < tableLimitX) {
        activePos.z = Math.max(tableLimitZ, activePos.z);
      } else {
        activePos.z = Math.max(0.2, activePos.z);
      }
      activePos.z = Math.min(8.0, activePos.z);
    }

    activePos.x = Math.max(-5.0, Math.min(5.0, activePos.x));

    activeMesh.position.copy(activePos);
    activeMesh.rotation.y = this.mouseLook.yaw + Math.PI;
    this.localIsMoving = isPlayerMoving;

    this.animateCharacterLimbs(activeMesh, dt, isPlayerMoving);

    // Câmera 3ª pessoa suave com Zoom
    const cameraDist = this.cameraZoom;
    const cameraHeight = 0.55 * this.cameraZoom + 0.3;

    const camOffset = new THREE.Vector3(0, cameraHeight, cameraDist);
    camOffset.applyAxisAngle(new THREE.Vector3(1, 0, 0), this.mouseLook.pitch);
    camOffset.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.mouseLook.yaw);

    const targetCamPos = activePos.clone().add(camOffset);
    this.camCurrentPos.lerp(targetCamPos, 0.18);
    this.camera.position.copy(this.camCurrentPos);

    const lookTarget = activePos.clone().add(new THREE.Vector3(0, 1.15, 0));
    lookTarget.add(forward.clone().multiplyScalar(5));
    this.camera.lookAt(lookTarget);
  }

  // --- ANIMAÇÃO HIPER-REALISTA DA TORCIDA (EA SPORTS FC 26) ---
  updateCrowd(dt, time) {
    const extraHype = this.celebrationIntensity * 0.15;

    for (let i = 0; i < this.crowdMembers.length; i++) {
      const fan = this.crowdMembers[i];
      const jumpWave = Math.sin(time * fan.userData.speed + fan.userData.phase);
      const jump = Math.max(0, jumpWave);

      // Pulo do torcedor
      fan.position.y = fan.userData.baseY + jump * (0.08 + extraHype);

      // Comportamentos específicos por arquétipo do FC 26:
      if (fan.userData.archetype === 'scarf') {
        // Balanço do cachecol esticado no ar
        const sway = Math.sin(time * 3.0 + fan.userData.phase) * 0.18;
        if (fan.userData.propMesh) {
          fan.userData.propMesh.rotation.z = sway;
          fan.userData.propMesh.position.y = 1.25 + jump * 0.08;
        }
        fan.userData.armL.rotation.z = Math.PI / 1.35 + sway * 0.5;
        fan.userData.armR.rotation.z = -Math.PI / 1.35 + sway * 0.5;
      } else if (fan.userData.archetype === 'flag') {
        // Balanço fluido da bandeira tremulando no mastro
        const flagWave = Math.sin(time * 4.2 + fan.userData.phase) * 0.35;
        if (fan.userData.propMesh) {
          fan.userData.propMesh.rotation.z = -Math.PI / 6 + flagWave * 0.4;
          fan.userData.propMesh.rotation.x = Math.cos(time * 3.5 + fan.userData.phase) * 0.2;
        }
        fan.userData.armR.rotation.z = -Math.PI / 1.4 + flagWave * 0.3;
      } else {
        // Vibração com os punhos para o alto
        fan.userData.armL.rotation.z = Math.PI / 3.2 + jump * (0.35 + extraHype);
        fan.userData.armR.rotation.z = -Math.PI / 3.2 - jump * (0.35 + extraHype);
      }
    }
  }

  updateReferee(dt) {
    if (!this.refereeArmPivot) return;
    this.refereeCurrentAngleZ += (this.refereeTargetAngleZ - this.refereeCurrentAngleZ) * (dt * 7);
    this.refereeArmPivot.rotation.z = this.refereeCurrentAngleZ;
  }

  updateHUD() {
    document.getElementById('score-player').innerText = this.scorePlayer;
    document.getElementById('score-cpu').innerText = this.scoreCpu;
    document.getElementById('touches-count').innerText = `${this.touches} / ${CONFIG.maxTouches}`;
  }

  showBanner(title, sub) {
    const banner = document.getElementById('banner-message');
    document.getElementById('banner-title').innerText = title;
    document.getElementById('banner-sub').innerText = sub;
    banner.classList.add('show');

    clearTimeout(this.bannerTimeout);
    this.bannerTimeout = setTimeout(() => {
      banner.classList.remove('show');
    }, 2200);
  }

  animate(timestamp) {
    requestAnimationFrame(this.animate);

    if (!this.lastTime) this.lastTime = timestamp;
    const dt = Math.min((timestamp - this.lastTime) / 1000, 0.1);
    this.lastTime = timestamp;
    const timeInSeconds = timestamp / 1000;

    if (!this.isPaused) {
      this.updatePlayer(dt);
      if (this.isOnline) {
        this.updateOnlineFrame(dt);
      } else {
        this.updateCPU(dt);
        this.updatePhysics(dt);
        if (this.isMatchActive) {
          this.autoSaveAccum += dt;
          if (this.autoSaveAccum >= 3.0) {
            this.autoSaveAccum = 0;
            this.saveProgress();
          }
        }
      }
      if (this.arena === 'gym') {
        this.updateCrowd(dt, timeInSeconds);
        this.updateReferee(dt);
      } else if (this.arena === 'beach') {
        this.updateBeach(dt, timeInSeconds);
      } else if (this.arena === 'airplane') {
        this.updateAirplane(dt, timeInSeconds);
        this.updatePowerEffects(dt);
        if (this.tutorialActive) {
          this.updateTutorialDynamicPhrase();
        }
      } else if (this.arena === 'legends') {
        this.updateLegends(dt, timeInSeconds);
      } else if (this.arena === 'street') {
        this.updateStreet(dt, timeInSeconds);
      }
    }

    this.renderer.render(this.scene, this.camera);
  }

  // --- SINCRONIZAÇÃO MULTIPLAYER ONLINE + INTERPOLAÇÃO ---
  beginOnlineMatch({ role, arena, hostName, guestName }) {
    this.isOnline = true;
    this.onlineRole = role;
    this.onlineHostName = hostName || 'Lucas';
    this.onlineGuestName = guestName || 'Player 2';
    this.isPaused = false;
    this.hasRemoteBallSnapshot = false;

    const p1El = document.getElementById('name-player');
    const p2El = document.getElementById('name-cpu');
    if (p1El) p1El.innerText = `🇧🇷 ${this.onlineHostName.toUpperCase()}`;
    if (p2El) p2El.innerText = `⚽ ${this.onlineGuestName.toUpperCase()}`;

    this.diffBadge.innerText = 'MODO: ONLINE 1v1';
    this.diffBadge.className = 'difficulty-badge';

    this.setArena(arena || 'gym');
    this.resetMatch();

    if (role === 'guest') {
      this.mouseLook = { yaw: Math.PI, pitch: 0.12 };
      this.camCurrentPos.set(0, 2.1, -5.5);
      this.remoteTargetPos.copy(this.playerPos);
      this.remoteTargetYaw = Math.PI;
    } else {
      this.mouseLook = { yaw: 0, pitch: 0.12 };
      this.camCurrentPos.set(0, 2.1, 5.5);
      this.remoteTargetPos.copy(this.cpuPos);
      this.remoteTargetYaw = 0;
    }

    if (this.isTouchDevice) {
      const mobileControls = document.getElementById('mobile-controls');
      if (mobileControls) mobileControls.classList.add('visible');
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('landscape').catch(() => {});
      }
    } else if (this.canvas.requestPointerLock) {
      this.canvas.requestPointerLock();
    }
  }

  updateOnlineFrame(dt) {
    const smoothFactor = 1 - Math.exp(-18 * dt);

    if (this.onlineRole === 'host') {
      // Interpolar personagem do Guest (cpuMesh)
      this.cpuPos.lerp(this.remoteTargetPos, smoothFactor);
      this.cpuMesh.position.copy(this.cpuPos);
      this.cpuMesh.rotation.y += (this.remoteTargetYaw - this.cpuMesh.rotation.y) * smoothFactor;
      if (this.remoteIsMoving) this.cpuMesh.userData.walkCycle += dt * 11;
      this.animateCharacterLimbs(this.cpuMesh, dt, this.remoteIsMoving);

      this.updatePhysics(dt);

      this.netSyncAccum += dt;
      if (this.netSyncAccum >= 0.033) {
        this.netSyncAccum = 0;
        this.multiplayer.send({
          type: 'state',
          px: this.playerPos.x,
          pz: this.playerPos.z,
          pyaw: this.playerMesh.rotation.y,
          pmov: !!this.localIsMoving,
          bx: this.ball.position.x,
          by: this.ball.position.y,
          bz: this.ball.position.z,
          bvx: this.ballVel.x,
          bvy: this.ballVel.y,
          bvz: this.ballVel.z,
          sp: this.scorePlayer,
          sc: this.scoreCpu,
          t: this.touches,
          srv: this.server,
          wait: this.isWaitingServe,
          over: this.roundOver
        });
      }
    } else {
      // Guest: envia input local e interpola Host + Bola
      this.netSyncAccum += dt;
      if (this.netSyncAccum >= 0.033) {
        this.netSyncAccum = 0;
        this.multiplayer.send({
          type: 'input',
          x: this.cpuPos.x,
          z: this.cpuPos.z,
          yaw: this.cpuMesh.rotation.y,
          mov: !!this.localIsMoving
        });
      }

      this.playerPos.lerp(this.remoteTargetPos, smoothFactor);
      this.playerMesh.position.copy(this.playerPos);
      this.playerMesh.rotation.y += (this.remoteTargetYaw - this.playerMesh.rotation.y) * smoothFactor;
      if (this.remoteIsMoving) this.playerMesh.userData.walkCycle += dt * 11;
      this.animateCharacterLimbs(this.playerMesh, dt, this.remoteIsMoving);

      if (this.controlRing && this.controlRing.material.opacity > 0) {
        this.controlRing.material.opacity -= dt * 2.2;
        this.controlRing.scale.addScalar(dt * 3.5);
      }

      if (this.hasRemoteBallSnapshot) {
        if (!this.isWaitingServe) {
          this.remoteBallTargetVel.y -= CONFIG.gravity * dt;
          this.remoteBallTargetPos.addScaledVector(this.remoteBallTargetVel, dt);
        }
        this.ball.position.lerp(this.remoteBallTargetPos, 1 - Math.exp(-22 * dt));
        this.ball.rotation.x += this.remoteBallTargetVel.z * dt * 3.5;
        this.ball.rotation.z -= this.remoteBallTargetVel.x * dt * 3.5;

        this.ballShadow.position.x = this.ball.position.x;
        this.ballShadow.position.z = this.ball.position.z;
        const tY = this.getTableHeightAtZ(this.ball.position.z);
        const sY = (tY !== null && Math.abs(this.ball.position.x) <= CONFIG.tableWidth / 2) ? tY : 0.01;
        this.ballShadow.position.y = sY + 0.006;
      }
    }
  }

  onNetworkMessage(msg) {
    if (!this.isOnline || !msg) return;

    if (msg.type === 'input' && this.onlineRole === 'host') {
      this.remoteTargetPos.set(msg.x, 0, msg.z);
      this.remoteTargetYaw = msg.yaw;
      this.remoteIsMoving = !!msg.mov;
      return;
    }

    if (msg.type === 'action' && this.onlineRole === 'host') {
      this.executeGuestAction(msg);
      return;
    }

    if (msg.type === 'state' && this.onlineRole === 'guest') {
      this.remoteTargetPos.set(msg.px, 0, msg.pz);
      this.remoteTargetYaw = msg.pyaw;
      this.remoteIsMoving = !!msg.pmov;

      this.remoteBallTargetPos.set(msg.bx, msg.by, msg.bz);
      this.remoteBallTargetVel.set(msg.bvx, msg.bvy, msg.bvz);
      if (!this.hasRemoteBallSnapshot) {
        this.ball.position.copy(this.remoteBallTargetPos);
        this.hasRemoteBallSnapshot = true;
      }

      this.server = msg.srv;
      this.isWaitingServe = msg.wait;
      this.roundOver = msg.over;
      if (this.scorePlayer !== msg.sp || this.scoreCpu !== msg.sc || this.touches !== msg.t) {
        this.scorePlayer = msg.sp;
        this.scoreCpu = msg.sc;
        this.touches = msg.t;
        this.updateHUD();
      }
      return;
    }

    if (msg.type === 'event' && this.onlineRole === 'guest') {
      if (msg.kind === 'sound') {
        if (msg.sound === 'kick') sounds.playKick();
        const mesh = (msg.who === 'cpu') ? this.cpuMesh : this.playerMesh;
        mesh.userData.kickTimer = 0.35;
        mesh.userData.kickSide = msg.kickSide || 'right';
      } else if (msg.kind === 'control') {
        sounds.playControl();
        const mesh = (msg.who === 'cpu') ? this.cpuMesh : this.playerMesh;
        mesh.userData.kickTimer = 0.30;
        mesh.userData.kickSide = 'left';
        if (msg.ringPos && this.controlRing) {
          this.controlRing.position.set(msg.ringPos.x, msg.ringPos.y, msg.ringPos.z);
          this.controlRing.material.opacity = 0.85;
          this.controlRing.scale.set(1, 1, 1);
        }
      } else if (msg.kind === 'point') {
        this.scorePlayer = msg.sp;
        this.scoreCpu = msg.sc;
        this.updateHUD();
        this.refereePointTo(msg.winner);
        sounds.playPointCheer();
        const p1Label = this.onlineHostName.toUpperCase();
        const p2Label = this.onlineGuestName.toUpperCase();
        const prefix = (this.arena === 'gym') ? 'Juiz confirmou: ' : '';
        if (msg.winner === 'player') {
          this.showBanner(`PONTO DE ${p1Label}! ⚽`, `👉 ${prefix}${msg.reason}`);
        } else {
          this.showBanner(`PONTO DE ${p2Label}! ⚽`, `👈 ${prefix}${msg.reason}`);
        }
      }
    }
  }

  executeGuestAction(msg) {
    if (this.roundOver) return;
    if (msg.pos) {
      this.cpuPos.set(msg.pos.x, 0, msg.pos.z);
      this.remoteTargetPos.copy(this.cpuPos);
    }

    if (msg.kind === 'serve') {
      if (!this.isWaitingServe || this.server !== 'cpu') return;
      this.isWaitingServe = false;
      this.touches = 1;
      this.lastHitter = 'cpu';
      this.sideWithBall = 'player';
      this.tableBouncesThisTurn = 0;
      this.lastBouncedSide = null;

      const aimDir = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), msg.aimYaw ?? Math.PI);
      const targetZ = 1.0 + Math.max(-0.3, Math.min(0.5, aimDir.z));
      const targetX = Math.max(-0.75, Math.min(0.75, aimDir.x * 2.2));
      const targetY = this.getTableHeightAtZ(targetZ) || 0.76;

      this.launchBallToTarget(this.ball.position, new THREE.Vector3(targetX, targetY, targetZ), 0.84);
      sounds.playKick();
      this.cpuMesh.userData.kickTimer = 0.35;
      this.cpuMesh.userData.kickSide = 'right';
      this.multiplayer.send({ type: 'event', kind: 'sound', sound: 'kick', who: 'cpu', kickSide: 'right' });
      this.updateHUD();
      return;
    }

    const ballX = this.ball.position.x;
    const ballY = this.ball.position.y;
    const ballZ = this.ball.position.z;
    const distToBall = this.cpuPos.distanceTo(new THREE.Vector3(ballX, 0, ballZ));

    if (msg.kind === 'control') {
      if (this.isWaitingServe && this.server === 'cpu') {
        this.executeGuestAction({ ...msg, kind: 'serve' });
        return;
      }
      if (ballZ < -0.05 && distToBall < 1.65 && ballY < 2.8 && ballY > 0.05 && this.touches < CONFIG.maxTouches) {
        this.touches++;
        this.sideWithBall = 'cpu';
        this.lastHitter = 'cpu';
        this.tableBouncesThisTurn = 0;
        this.ball.position.x = this.cpuPos.x * 0.8 + this.ball.position.x * 0.2;
        this.ball.position.z = this.cpuPos.z + 0.5;
        this.ball.position.y = Math.max(0.9, Math.min(1.4, this.ball.position.y));
        this.ballVel.set(0, 5.4, 0.1);
        this.controlRing.position.set(this.ball.position.x, this.ball.position.y, this.ball.position.z);
        this.controlRing.material.opacity = 0.85;
        this.controlRing.scale.set(1, 1, 1);
        sounds.playControl();
        this.cpuMesh.userData.kickTimer = 0.30;
        this.cpuMesh.userData.kickSide = 'left';
        this.multiplayer.send({
          type: 'event',
          kind: 'control',
          who: 'cpu',
          ringPos: { x: this.ball.position.x, y: this.ball.position.y, z: this.ball.position.z }
        });
        this.updateHUD();
      }
      return;
    }

    if (msg.kind === 'kick') {
      if (this.isWaitingServe && this.server === 'cpu') {
        this.executeGuestAction({ ...msg, kind: 'serve' });
        return;
      }
      if (ballZ < 0.0 && distToBall < 1.85 && ballY < 2.8 && ballY > 0.05) {
        this.touches++;
        this.lastHitter = 'cpu';
        this.sideWithBall = 'player';
        this.tableBouncesThisTurn = 0;
        this.lastBouncedSide = null;

        const aimDir = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), msg.aimYaw ?? Math.PI);
        const targetZ = 1.1 + Math.max(-0.4, Math.min(0.55, aimDir.z));
        const targetX = Math.max(-0.8, Math.min(0.8, aimDir.x * 2.4));
        const targetY = this.getTableHeightAtZ(targetZ) || 0.76;

        this.launchBallToTarget(this.ball.position, new THREE.Vector3(targetX, targetY, targetZ), 0.76);
        sounds.playKick();
        this.cpuMesh.userData.kickTimer = 0.35;
        this.cpuMesh.userData.kickSide = 'right';
        this.multiplayer.send({ type: 'event', kind: 'sound', sound: 'kick', who: 'cpu', kickSide: 'right' });
        this.updateHUD();
      }
    }
  }

  pauseGame() {
    if (this.isPaused) return;
    this.isPaused = true;
    if (!this.isOnline && this.isMatchActive && this.gameMode !== 'career') {
      this.saveProgress();
    }
    this.keys = {};
    this.joystickInput.x = 0;
    this.joystickInput.y = 0;
    const knob = document.getElementById('joystick-knob');
    if (knob) knob.style.transform = 'translate(-50%, -50%)';
    if (document.pointerLockElement === this.canvas && document.exitPointerLock) {
      document.exitPointerLock();
    }
    const mobileControls = document.getElementById('mobile-controls');
    if (mobileControls) mobileControls.classList.remove('visible');
    const tutCard = document.getElementById('tutorial-hud-card');
    if (tutCard) tutCard.classList.remove('visible');
    const warnEl = document.getElementById('pause-career-warning');
    if (warnEl) {
      warnEl.style.display = (!this.isOnline && this.gameMode === 'career' && this.isMatchActive && !this.matchSettled)
        ? 'block'
        : 'none';
    }
    const pauseOverlay = document.getElementById('pause-overlay');
    if (pauseOverlay) pauseOverlay.style.display = 'flex';
  }

  resumeGame() {
    if (!this.isPaused) return;
    this.isPaused = false;
    const pauseOverlay = document.getElementById('pause-overlay');
    if (pauseOverlay) pauseOverlay.style.display = 'none';
    if (this.isTouchDevice) {
      const mobileControls = document.getElementById('mobile-controls');
      if (mobileControls) mobileControls.classList.add('visible');
    } else if (this.canvas.requestPointerLock) {
      this.canvas.requestPointerLock();
    }
    if (this.tutorialActive) {
      const tutCard = document.getElementById('tutorial-hud-card');
      if (tutCard) tutCard.classList.add('visible');
    }
  }

  returnToMenu() {
    this.isPaused = false;
    this.keys = {};
    this.joystickInput.x = 0;
    this.joystickInput.y = 0;
    const pauseOverlay = document.getElementById('pause-overlay');
    if (pauseOverlay) pauseOverlay.style.display = 'none';
    const mobileControls = document.getElementById('mobile-controls');
    if (mobileControls) mobileControls.classList.remove('visible');
    const tutCard = document.getElementById('tutorial-hud-card');
    if (tutCard) tutCard.classList.remove('visible');

    // Abandonar partida válida do modo Carreira conta como derrota
    if (!this.isOnline && this.gameMode === 'career' && this.isMatchActive && !this.matchSettled && this.account) {
      this.matchSettled = true;
      this.isMatchActive = false;
      this.account.stats.losses++;
      this.account.stats.matchesPlayed++;
      this.account.activeMatch = null;
      const outcome = CareerSystem.applyMatchOutcome(this.account.career, false, this.currentMatchId);
      this.saveAccount();
      this.applyAccountToUI();
      this.showCareerResultOverlay(outcome, true, false);
      return;
    }

    if (!this.isOnline && this.isMatchActive) {
      this.saveProgress();
      this.isMatchActive = false;
    }
    if (this.isOnline) {
      this.multiplayer.leaveRoom();
      this.isOnline = false;
      this.onlineRole = null;
      const p1El = document.getElementById('name-player');
      const p2El = document.getElementById('name-cpu');
      if (p1El) p1El.innerText = `🇧🇷 ${this.getPlayerNick().toUpperCase()}`;
      if (p2El) p2El.innerText = '🤖 COMPUTADOR';
    }
    const playModeOverlay = document.getElementById('play-mode-overlay');
    if (playModeOverlay) playModeOverlay.style.display = 'none';
    const diffOverlay = document.getElementById('difficulty-overlay');
    if (diffOverlay) diffOverlay.style.display = 'none';
    const arenaOverlay = document.getElementById('arena-overlay');
    if (arenaOverlay) arenaOverlay.style.display = 'none';
    const resultOverlay = document.getElementById('career-result-overlay');
    if (resultOverlay) resultOverlay.style.display = 'none';

    // Se ainda não concluiu o treinamento obrigatório, retoma direto no treinamento
    if (this.account && this.account.career && !this.account.career.trainingCompleted) {
      this.resetMatch();
      this.openMandatoryTraining();
      return;
    }

    const startOverlay = document.getElementById('start-overlay');
    if (startOverlay) startOverlay.style.display = 'flex';
    this.stopInteractiveTutorial();
    this.resetMatch();
    this.resetMatchPowerState();
    this.applyAccountToUI();
  }

  // --- SISTEMA DE CONTA E SALVAMENTO AUTOMÁTICO (localStorage) ---
  getPlayerNick() {
    return (this.account && this.account.nick) ? this.account.nick : 'Jogador';
  }

  loadAccount() {
    try {
      const raw = localStorage.getItem(this.accountStorageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.nick !== 'string' || !parsed.nick.trim()) return null;
      parsed.nick = parsed.nick.trim().slice(0, 14);
      parsed.stats = parsed.stats || { matchesPlayed: 0, wins: 0, losses: 0, totalPointsScored: 0 };
      parsed.preferences = parsed.preferences || { difficulty: 'amador', arena: 'backyard' };
      const hasLegacy = (parsed.stats.matchesPlayed || 0) > 0;
      parsed.career = window.CareerSystem
        ? CareerSystem.normalizeCareer(parsed.career, hasLegacy)
        : parsed.career;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  saveAccount() {
    if (!this.account) return;
    try {
      localStorage.setItem(this.accountStorageKey, JSON.stringify(this.account));
    } catch (e) {}
  }

  initAccountSystem() {
    const accountOverlay = document.getElementById('account-overlay');
    const startOverlay = document.getElementById('start-overlay');
    const nickInput = document.getElementById('account-nick-input');
    const errorText = document.getElementById('account-error-text');
    const btnSave = document.getElementById('btn-save-account');
    const btnEditNick = document.getElementById('btn-edit-nick');
    const btnContinue = document.getElementById('btn-continue-match');

    const submitAccount = () => {
      const raw = nickInput ? nickInput.value.trim() : '';
      if (raw.length < 2) {
        if (errorText) errorText.innerText = 'Digite um nick com pelo menos 2 caracteres.';
        return;
      }
      if (errorText) errorText.innerText = '';
      this.createOrUpdateAccount(raw);
    };

    if (btnSave) btnSave.addEventListener('click', submitAccount);
    if (nickInput) {
      nickInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitAccount();
        }
      });
    }
    if (btnEditNick) {
      btnEditNick.addEventListener('click', () => {
        if (startOverlay) startOverlay.style.display = 'none';
        if (accountOverlay) accountOverlay.style.display = 'flex';
        if (nickInput) {
          nickInput.value = this.getPlayerNick();
          nickInput.focus();
        }
        if (errorText) errorText.innerText = '';
      });
    }
    if (btnContinue) {
      btnContinue.addEventListener('click', () => {
        sounds.init();
        this.resumeSavedMatch();
      });
    }

    const saveOnExit = () => {
      if (!this.isOnline && this.isMatchActive) {
        if (this.gameMode === 'career' && !this.matchSettled && this.account) {
          this.matchSettled = true;
          this.isMatchActive = false;
          this.account.stats.losses++;
          this.account.stats.matchesPlayed++;
          this.account.activeMatch = null;
          CareerSystem.applyMatchOutcome(this.account.career, false, this.currentMatchId);
          this.saveAccount();
        } else if (this.gameMode !== 'career') {
          this.saveProgress();
        }
      }
    };
    window.addEventListener('beforeunload', saveOnExit);
    window.addEventListener('pagehide', saveOnExit);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && !this.isOnline && this.isMatchActive && this.gameMode !== 'career') {
        this.saveProgress();
      }
    });

    this.account = this.loadAccount();
    if (!this.account) {
      if (startOverlay) startOverlay.style.display = 'none';
      if (accountOverlay) accountOverlay.style.display = 'flex';
      if (nickInput) setTimeout(() => nickInput.focus(), 80);
    } else {
      this.applyAccountToUI();
      if (this.account.career && !this.account.career.trainingCompleted) {
        if (this.account.activeMatch && this.account.activeMatch.gameMode === 'mandatory_training') {
          this.restoreSavedMatch(this.account.activeMatch);
          this.isMatchActive = false;
        }
        this.openMandatoryTraining();
      } else if (this.account.activeMatch && this.account.activeMatch.gameMode !== 'career') {
        this.restoreSavedMatch(this.account.activeMatch);
        this.isMatchActive = false; // Aguarda clique em Continuar ou Jogar no menu
      }
    }
  }

  createOrUpdateAccount(rawNick) {
    const cleanNick = rawNick.trim().slice(0, 14);
    const isNewAccount = !this.account;
    if (isNewAccount) {
      this.account = {
        nick: cleanNick,
        createdAt: Date.now(),
        lastPlayedAt: Date.now(),
        stats: {
          matchesPlayed: 0,
          wins: 0,
          losses: 0,
          totalPointsScored: 0
        },
        preferences: {
          difficulty: 'amador',
          arena: 'backyard'
        },
        career: window.CareerSystem ? CareerSystem.createDefaultCareer(false) : null,
        activeMatch: null
      };
    } else {
      this.account.nick = cleanNick;
      this.account.lastPlayedAt = Date.now();
    }
    this.saveAccount();
    this.applyAccountToUI();

    const accountOverlay = document.getElementById('account-overlay');
    const startOverlay = document.getElementById('start-overlay');
    if (accountOverlay) accountOverlay.style.display = 'none';

    if (this.account.career && !this.account.career.trainingCompleted) {
      this.openMandatoryTraining();
    } else if (startOverlay) {
      startOverlay.style.display = 'flex';
    }
  }

  applyAccountToUI() {
    if (!this.account) return;
    const nick = this.getPlayerNick();
    const stats = this.account.stats || { wins: 0, losses: 0, totalPointsScored: 0 };

    const badgeBar = document.getElementById('account-badge-bar');
    const nickEl = document.getElementById('account-nick-display');
    const statsEl = document.getElementById('account-stats-display');
    if (badgeBar) badgeBar.classList.add('visible');
    if (nickEl) nickEl.innerText = `👤 ${nick}`;
    if (statsEl) statsEl.innerText = `${stats.wins || 0}V • ${stats.losses || 0}D • ${stats.totalPointsScored || 0} pts`;

    if (this.account.career && window.CareerSystem) {
      const progress = CareerSystem.getArenaProgress(this.account.career.trophies);
      const summaryCard = document.getElementById('career-summary-card');
      const trophiesEl = document.getElementById('menu-career-trophies');
      const arenaEl = document.getElementById('menu-career-arena');
      const fillEl = document.getElementById('menu-career-progress-fill');
      const textEl = document.getElementById('menu-career-progress-text');

      if (summaryCard) summaryCard.classList.add('visible');
      if (trophiesEl) trophiesEl.innerText = `🏆 ${progress.trophies} Troféus`;
      if (arenaEl) arenaEl.innerText = `${progress.current.icon} ${progress.current.name}`;
      if (fillEl) fillEl.style.width = `${progress.percent.toFixed(1)}%`;
      if (textEl) {
        textEl.innerText = progress.isMaxArena
          ? '👑 Arena máxima alcançada! Continue acumulando troféus.'
          : `${progress.trophies} / ${progress.next.minTrophies} troféus para ${progress.next.icon} ${progress.next.name}`;
      }
    }

    if (!this.isOnline) {
      const p1El = document.getElementById('name-player');
      if (p1El) p1El.innerText = `🇧🇷 ${nick.toUpperCase()}`;
    }

    this.renderPowerSelector();

    const mpInput = document.getElementById('mp-player-name');
    if (mpInput) mpInput.value = nick;
    if (this.multiplayer) this.multiplayer.playerName = nick;

    const btnContinue = document.getElementById('btn-continue-match');
    if (btnContinue) {
      const m = this.account.activeMatch;
      const canContinue = m && m.gameMode !== 'career' && (m.scorePlayer > 0 || m.scoreCpu > 0 || m.touches > 0);
      if (canContinue) {
        const arenaObj = window.CareerSystem ? CareerSystem.getArenaById(m.arena) : null;
        const arenaLabel = arenaObj ? arenaObj.shortName : (m.arena === 'beach' ? 'Praia' : 'Ginásio');
        btnContinue.innerText = `▶ CONTINUAR (${m.scorePlayer} x ${m.scoreCpu} • ${arenaLabel})`;
        btnContinue.style.display = 'inline-block';
      } else {
        btnContinue.style.display = 'none';
      }
    }
  }

  saveProgress() {
    if (!this.account) return;
    this.account.lastPlayedAt = Date.now();
    this.account.preferences = {
      difficulty: this.difficulty,
      arena: this.arena
    };
    if (!this.isOnline && this.isMatchActive && this.gameMode !== 'career') {
      this.account.activeMatch = {
        gameMode: this.gameMode,
        scorePlayer: this.scorePlayer,
        scoreCpu: this.scoreCpu,
        server: this.server,
        difficulty: this.difficulty,
        arena: this.arena,
        isWaitingServe: this.isWaitingServe,
        touches: this.touches,
        sideWithBall: this.sideWithBall,
        lastHitter: this.lastHitter,
        playerPos: { x: this.playerPos.x, y: this.playerPos.y, z: this.playerPos.z },
        cpuPos: { x: this.cpuPos.x, y: this.cpuPos.y, z: this.cpuPos.z },
        ballPos: { x: this.ball.position.x, y: this.ball.position.y, z: this.ball.position.z },
        ballVel: { x: this.ballVel.x, y: this.ballVel.y, z: this.ballVel.z },
        savedAt: Date.now()
      };
    }
    this.saveAccount();
  }

  restoreSavedMatch(m) {
    if (!m) return;
    this.gameMode = m.gameMode || 'training';
    this.setDifficulty(m.difficulty || 'amador');
    this.setArena(m.arena || 'backyard');
    this.scorePlayer = m.scorePlayer || 0;
    this.scoreCpu = m.scoreCpu || 0;
    this.server = m.server || 'player';
    this.isWaitingServe = typeof m.isWaitingServe === 'boolean' ? m.isWaitingServe : true;
    this.touches = m.touches || 0;
    this.sideWithBall = m.sideWithBall || 'player';
    this.lastHitter = m.lastHitter || 'player';
    this.roundOver = false;

    if (m.playerPos) this.playerPos.set(m.playerPos.x, m.playerPos.y, m.playerPos.z);
    if (m.cpuPos) this.cpuPos.set(m.cpuPos.x, m.cpuPos.y, m.cpuPos.z);
    if (m.ballPos) this.ball.position.set(m.ballPos.x, m.ballPos.y, m.ballPos.z);
    if (m.ballVel) this.ballVel.set(m.ballVel.x, m.ballVel.y, m.ballVel.z);

    this.playerMesh.position.copy(this.playerPos);
    this.cpuMesh.position.copy(this.cpuPos);
    this.updateHUD();
    if (this.tutorialActive && this.tutorialStep === 1) {
      this.advanceTutorialStep(2);
    }
  }

  resumeSavedMatch() {
    if (!this.account || !this.account.activeMatch) return;
    this.restoreSavedMatch(this.account.activeMatch);
    this.isPaused = false;
    this.isMatchActive = true;

    const startOverlay = document.getElementById('start-overlay');
    const diffOverlay = document.getElementById('difficulty-overlay');
    const arenaOverlay = document.getElementById('arena-overlay');
    if (startOverlay) startOverlay.style.display = 'none';
    if (diffOverlay) diffOverlay.style.display = 'none';
    if (arenaOverlay) arenaOverlay.style.display = 'none';

    if (this.isTouchDevice) {
      const mobileControls = document.getElementById('mobile-controls');
      if (mobileControls) mobileControls.classList.add('visible');
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('landscape').catch(() => {});
      }
    } else if (this.canvas.requestPointerLock) {
      this.canvas.requestPointerLock();
    }
  }

  // --- CONFIGURAÇÕES DE SOM E TECLAS ---
  loadSettings() {
    const base = {
      soundEnabled: this.defaultSettings.soundEnabled,
      soundVolume: this.defaultSettings.soundVolume,
      mobileButtonsSide: this.defaultSettings.mobileButtonsSide,
      keybinds: { ...this.defaultSettings.keybinds }
    };
    try {
      const raw = localStorage.getItem(this.settingsStorageKey);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (typeof parsed.soundEnabled === 'boolean') base.soundEnabled = parsed.soundEnabled;
      if (typeof parsed.soundVolume === 'number') {
        base.soundVolume = Math.max(0, Math.min(100, Math.round(parsed.soundVolume)));
      }
      if (parsed.mobileButtonsSide === 'left' || parsed.mobileButtonsSide === 'right') {
        base.mobileButtonsSide = parsed.mobileButtonsSide;
      }
      if (parsed.keybinds && typeof parsed.keybinds === 'object') {
        ['serve', 'control', 'kick'].forEach((action) => {
          if (typeof parsed.keybinds[action] === 'string' && parsed.keybinds[action]) {
            base.keybinds[action] = parsed.keybinds[action];
          }
        });
      }
    } catch (_) {}
    return base;
  }

  saveSettings() {
    try {
      localStorage.setItem(this.settingsStorageKey, JSON.stringify(this.settings));
    } catch (_) {}
  }

  formatKeyCode(code) {
    if (!code) return '?';
    if (code.startsWith('Key')) return code.slice(3).toUpperCase();
    if (code.startsWith('Digit')) return code.slice(5);
    if (code.startsWith('Numpad')) return 'NUM ' + code.slice(6);
    const map = {
      Space: 'ESPAÇO',
      Enter: 'ENTER',
      ShiftLeft: 'SHIFT',
      ShiftRight: 'SHIFT',
      ControlLeft: 'CTRL',
      ControlRight: 'CTRL',
      AltLeft: 'ALT',
      Tab: 'TAB',
      ArrowUp: '↑',
      ArrowDown: '↓',
      ArrowLeft: '←',
      ArrowRight: '→'
    };
    return map[code] || code.toUpperCase();
  }

  applySettingsToGame() {
    sounds.setMuted(!this.settings.soundEnabled);
    sounds.setVolume(this.settings.soundVolume / 100);

    const toggleBtn = document.getElementById('btn-toggle-sound');
    if (toggleBtn) {
      toggleBtn.innerText = this.settings.soundEnabled ? '🔊 Ligado' : '🔇 Mudo';
      toggleBtn.classList.toggle('selected', this.settings.soundEnabled);
    }

    const slider = document.getElementById('settings-volume-slider');
    const volLabel = document.getElementById('settings-volume-label');
    if (slider) slider.value = String(this.settings.soundVolume);
    if (volLabel) volLabel.innerText = `${this.settings.soundVolume}%`;

    const desktopKeysSection = document.getElementById('settings-desktop-keys');
    const mobileLayoutSection = document.getElementById('settings-mobile-layout');
    if (desktopKeysSection) desktopKeysSection.style.display = this.isTouchDevice ? 'none' : 'block';
    if (mobileLayoutSection) mobileLayoutSection.style.display = this.isTouchDevice ? 'block' : 'none';

    const mobileControls = document.getElementById('mobile-controls');
    if (mobileControls) {
      mobileControls.classList.toggle('swapped', this.settings.mobileButtonsSide === 'left');
    }
    const btnSideRight = document.getElementById('btn-mobile-side-right');
    const btnSideLeft = document.getElementById('btn-mobile-side-left');
    if (btnSideRight) btnSideRight.classList.toggle('selected', this.settings.mobileButtonsSide !== 'left');
    if (btnSideLeft) btnSideLeft.classList.toggle('selected', this.settings.mobileButtonsSide === 'left');

    const actions = [
      { action: 'serve', btnId: 'btn-bind-serve', hudId: 'hud-key-serve', hintId: 'hint-key-serve' },
      { action: 'control', btnId: 'btn-bind-control', hudId: 'hud-key-control', hintId: 'hint-key-control' },
      { action: 'kick', btnId: 'btn-bind-kick', hudId: 'hud-key-kick', hintId: 'hint-key-kick' }
    ];
    actions.forEach(({ action, btnId, hudId, hintId }) => {
      const label = this.formatKeyCode(this.settings.keybinds[action]);
      const btn = document.getElementById(btnId);
      if (btn) {
        const isListening = this.listeningKeyAction === action;
        btn.classList.toggle('listening', isListening);
        btn.innerText = isListening ? 'Pressione...' : label;
      }
      const hudEl = document.getElementById(hudId);
      if (hudEl) hudEl.innerText = label;
      const hintEl = document.getElementById(hintId);
      if (hintEl) hintEl.innerText = `Tecla [${label}]`;
    });
  }

  assignKeybind(action, newCode) {
    const previousCode = this.settings.keybinds[action];
    const otherAction = ['serve', 'control', 'kick'].find(
      (a) => a !== action && this.settings.keybinds[a] === newCode
    );
    if (otherAction) {
      this.settings.keybinds[otherAction] = previousCode;
    }
    this.settings.keybinds[action] = newCode;
    this.listeningKeyAction = null;
    this.saveSettings();
    this.applySettingsToGame();
    const st = document.getElementById('settings-status-text');
    if (st) {
      const names = { serve: 'Sacar', control: 'Ajeitar', kick: 'Chutar' };
      st.innerText = `✅ ${names[action]} alterado para [${this.formatKeyCode(newCode)}]`;
    }
  }

  resetDefaultSettings() {
    this.settings = {
      soundEnabled: this.defaultSettings.soundEnabled,
      soundVolume: this.defaultSettings.soundVolume,
      mobileButtonsSide: this.defaultSettings.mobileButtonsSide,
      keybinds: { ...this.defaultSettings.keybinds }
    };
    this.listeningKeyAction = null;
    this.saveSettings();
    this.applySettingsToGame();
    const st = document.getElementById('settings-status-text');
    if (st) st.innerText = '↺ Configurações restauradas para o padrão.';
  }

  openSettings() {
    sounds.init();
    this.listeningKeyAction = null;
    if (!this.isPaused && this.isMatchActive) {
      this.settingsPausedGame = true;
      this.isPaused = true;
      this.keys = {};
      if (document.pointerLockElement === this.canvas && document.exitPointerLock) {
        document.exitPointerLock();
      }
      const mobileControls = document.getElementById('mobile-controls');
      if (mobileControls) mobileControls.classList.remove('visible');
    } else {
      this.settingsPausedGame = false;
    }
    const st = document.getElementById('settings-status-text');
    if (st) st.innerText = '';
    this.applySettingsToGame();
    const overlay = document.getElementById('settings-overlay');
    if (overlay) overlay.style.display = 'flex';
  }

  closeSettings() {
    this.listeningKeyAction = null;
    const overlay = document.getElementById('settings-overlay');
    if (overlay) overlay.style.display = 'none';
    if (this.settingsPausedGame) {
      this.settingsPausedGame = false;
      this.isPaused = false;
      if (this.isTouchDevice) {
        const mobileControls = document.getElementById('mobile-controls');
        if (mobileControls) mobileControls.classList.add('visible');
      } else if (this.canvas.requestPointerLock) {
        this.canvas.requestPointerLock();
      }
    }
  }

  setupSettingsEvents() {
    const btnSettings = document.getElementById('settings-btn');
    const btnClose = document.getElementById('btn-settings-close');
    const btnReset = document.getElementById('btn-settings-reset');
    const btnToggleSound = document.getElementById('btn-toggle-sound');
    const volSlider = document.getElementById('settings-volume-slider');
    const btnTestSound = document.getElementById('btn-test-sound');

    if (btnSettings) {
      btnSettings.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openSettings();
      });
      btnSettings.addEventListener('touchstart', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.openSettings();
      }, { passive: false });
    }
    if (btnClose) {
      btnClose.addEventListener('click', () => this.closeSettings());
    }
    if (btnReset) {
      btnReset.addEventListener('click', () => this.resetDefaultSettings());
    }
    if (btnToggleSound) {
      btnToggleSound.addEventListener('click', () => {
        sounds.init();
        this.settings.soundEnabled = !this.settings.soundEnabled;
        this.saveSettings();
        this.applySettingsToGame();
      });
    }
    if (volSlider) {
      volSlider.addEventListener('input', (e) => {
        sounds.init();
        this.settings.soundVolume = Math.max(0, Math.min(100, Number(e.target.value) || 0));
        this.saveSettings();
        this.applySettingsToGame();
      });
    }
    if (btnTestSound) {
      btnTestSound.addEventListener('click', () => {
        sounds.init();
        sounds.playKick();
      });
    }

    const btnSideRight = document.getElementById('btn-mobile-side-right');
    const btnSideLeft = document.getElementById('btn-mobile-side-left');
    if (btnSideRight) {
      btnSideRight.addEventListener('click', () => {
        this.settings.mobileButtonsSide = 'right';
        this.saveSettings();
        this.applySettingsToGame();
        const st = document.getElementById('settings-status-text');
        if (st) st.innerText = '👉 Botões posicionados à direita e joystick à esquerda.';
      });
    }
    if (btnSideLeft) {
      btnSideLeft.addEventListener('click', () => {
        this.settings.mobileButtonsSide = 'left';
        this.saveSettings();
        this.applySettingsToGame();
        const st = document.getElementById('settings-status-text');
        if (st) st.innerText = '👈 Botões posicionados à esquerda e joystick à direita.';
      });
    }

    [
      { id: 'btn-bind-serve', action: 'serve', name: 'Sacar' },
      { id: 'btn-bind-control', action: 'control', name: 'Ajeitar' },
      { id: 'btn-bind-kick', action: 'kick', name: 'Chutar' }
    ].forEach(({ id, action, name }) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener('click', () => {
        this.listeningKeyAction = action;
        this.applySettingsToGame();
        const st = document.getElementById('settings-status-text');
        if (st) st.innerText = `⌨️ Pressione a nova tecla para "${name}" (ESC para cancelar)`;
      });
    });
  }

  // --- MÉTODOS DO MODO CARREIRA, TREINAMENTO, TROFÉUS E BLOQUEIOS ---
  isArenaUnlocked(arenaId) {
    if (!this.account || !this.account.career) return arenaId === 'backyard';
    return this.account.career.unlockedArenas.includes(arenaId);
  }

  isArenaPlayed(arenaId) {
    if (!this.account || !this.account.career) return arenaId === 'backyard';
    return this.account.career.playedArenas.includes(arenaId);
  }

  openMandatoryTraining() {
    this.gameMode = 'mandatory_training';
    const startOverlay = document.getElementById('start-overlay');
    const playModeOverlay = document.getElementById('play-mode-overlay');
    const diffOverlay = document.getElementById('difficulty-overlay');
    const arenaOverlay = document.getElementById('arena-overlay');
    const diffTitle = document.getElementById('difficulty-title');
    const diffSub = document.getElementById('difficulty-subtitle');
    const btnDiffBack = document.getElementById('btn-diff-back');

    if (startOverlay) startOverlay.style.display = 'none';
    if (playModeOverlay) playModeOverlay.style.display = 'none';
    if (arenaOverlay) arenaOverlay.style.display = 'none';
    if (diffTitle) diffTitle.innerText = '🎓 TREINAMENTO OBRIGATÓRIO';
    if (diffSub) {
      diffSub.innerText = 'Escolha Amador ou Avançado para jogar sua partida de estreia no Quintal dos Craques e liberar o Modo Carreira (não vale troféus):';
    }
    if (btnDiffBack) btnDiffBack.style.display = 'none';
    if (diffOverlay) diffOverlay.style.display = 'flex';
  }

  refreshPlayModeOverlay() {
    if (!this.account || !this.account.career || !window.CareerSystem) return;
    const career = this.account.career;
    const arena = CareerSystem.getArenaForTrophies(career.trophies);
    const metaEl = document.getElementById('career-mode-meta');
    if (metaEl) {
      metaEl.innerText = `${arena.icon} ${arena.name} • Dificuldade: ${arena.difficultyLabel} • 🏆 ${career.trophies}`;
    }
  }

  refreshTrainingArenaCards() {
    if (!window.CareerSystem) return;
    const arenas = CareerSystem.getArenas();
    arenas.forEach((arena) => {
      const card = document.getElementById(`btn-arena-${arena.id}`);
      if (!card) return;
      const unlocked = this.isArenaPlayed(arena.id);
      card.classList.toggle('locked', !unlocked);
      const badge = card.querySelector('.arena-lock-badge');
      if (badge) {
        badge.innerText = this.isArenaUnlocked(arena.id)
          ? '🔒 Dispute 1 partida na Carreira primeiro'
          : `🔒 Desbloqueia com ${arena.minTrophies} 🏆`;
      }
    });
  }

  refreshMultiplayerArenaChips() {
    if (!this.mpArenaChips) return;
    const career = this.account && this.account.career;
    const fallbackArena = (career && this.isArenaUnlocked(career.currentArena)) ? career.currentArena : 'backyard';
    if (!this.isArenaUnlocked(this.selectedMpArena)) {
      this.selectedMpArena = fallbackArena;
    }

    this.mpArenaChips.forEach(({ el, arena }) => {
      const unlocked = this.isArenaUnlocked(arena);
      const arenaObj = window.CareerSystem ? CareerSystem.getArenaById(arena) : null;
      const baseLabel = arenaObj ? `${arenaObj.icon} ${arenaObj.shortName}` : el.innerText;
      el.classList.toggle('locked', !unlocked);
      el.disabled = !unlocked;
      el.innerText = unlocked ? baseLabel : `🔒 ${baseLabel}`;
      el.title = unlocked
        ? `Selecionar ${arenaObj ? arenaObj.name : arena}`
        : `Desbloqueie na Carreira com ${arenaObj ? arenaObj.minTrophies : 0} troféus`;
      el.classList.toggle('selected', unlocked && this.selectedMpArena === arena);
    });
  }

  startCareerMatch() {
    if (!this.account || !this.account.career || !window.CareerSystem) return;
    if (!this.account.career.trainingCompleted) {
      this.openMandatoryTraining();
      return;
    }
    const career = this.account.career;
    const arena = CareerSystem.getArenaForTrophies(career.trophies);
    if (!career.playedArenas.includes(arena.id)) {
      career.playedArenas.push(arena.id);
      this.saveAccount();
    }
    this.startArenaMatch(arena.id, 'career', arena.difficultyKey);
  }

  startArenaMatch(arenaType, mode, difficultyLevel) {
    this.gameMode = mode || 'training';
    this.currentMatchId = `match_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    this.matchSettled = false;

    if (this.account) {
      this.account.activeMatch = null;
      if (this.account.career && mode === 'career' && !this.account.career.playedArenas.includes(arenaType)) {
        this.account.career.playedArenas.push(arenaType);
      }
    }

    this.setDifficulty(difficultyLevel);
    this.setArena(arenaType);
    this.resetMatch();
    this.resetMatchPowerState();
    this.isMatchActive = true;
    this.isPaused = false;
    this.saveProgress();

    const startOverlay = document.getElementById('start-overlay');
    const playModeOverlay = document.getElementById('play-mode-overlay');
    const diffOverlay = document.getElementById('difficulty-overlay');
    const arenaOverlay = document.getElementById('arena-overlay');
    if (startOverlay) startOverlay.style.display = 'none';
    if (playModeOverlay) playModeOverlay.style.display = 'none';
    if (diffOverlay) diffOverlay.style.display = 'none';
    if (arenaOverlay) arenaOverlay.style.display = 'none';

    if (this.isTouchDevice) {
      const mobileControls = document.getElementById('mobile-controls');
      if (mobileControls) mobileControls.classList.add('visible');
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('landscape').catch(() => {});
      }
    } else if (this.canvas.requestPointerLock) {
      this.canvas.requestPointerLock();
    }
  }

  handleOfflineMatchEnd(won, p1Label, p2Label) {
    if (this.matchSettled) return;
    this.matchSettled = true;
    this.isMatchActive = false;

    let careerOutcome = null;
    let trainingJustCompleted = false;

    if (this.account) {
      if (won) this.account.stats.wins++;
      else this.account.stats.losses++;
      this.account.stats.matchesPlayed++;
      this.account.activeMatch = null;

      if (this.gameMode === 'mandatory_training' && this.account.career) {
        this.account.career.trainingCompleted = true;
        this.account.career.trophies = 0;
        this.account.career.currentArena = 'backyard';
        if (!this.account.career.unlockedArenas.includes('backyard')) {
          this.account.career.unlockedArenas.push('backyard');
        }
        if (!this.account.career.playedArenas.includes('backyard')) {
          this.account.career.playedArenas.push('backyard');
        }
        trainingJustCompleted = true;
      } else if (this.gameMode === 'career' && this.account.career && window.CareerSystem) {
        careerOutcome = CareerSystem.applyMatchOutcome(this.account.career, won, this.currentMatchId);
      }

      this.saveAccount();
      this.applyAccountToUI();
    }

    const bannerTitle = won ? `🏆 ${p1Label} VENCEU! 🥇` : `FIM DE PARTIDA!`;
    const bannerSub = trainingJustCompleted
      ? 'Treinamento concluído! Modo Carreira liberado!'
      : (won ? 'Parabéns pela vitória!' : `${p2Label} venceu esta partida.`);
    this.showBanner(bannerTitle, bannerSub);

    setTimeout(() => {
      if (document.pointerLockElement === this.canvas && document.exitPointerLock) {
        document.exitPointerLock();
      }
      const mobileControls = document.getElementById('mobile-controls');
      if (mobileControls) mobileControls.classList.remove('visible');
      this.showCareerResultOverlay(careerOutcome, false, trainingJustCompleted, won);
    }, 1700);
  }

  animateTrophyNumber(el, from, to, suffix = '') {
    if (!el) return;
    if (from === to) {
      el.innerText = `${to}${suffix}`;
      return;
    }
    const start = performance.now();
    const duration = 680;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(from + (to - from) * eased);
      el.innerText = `${val}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  showCareerResultOverlay(outcome, abandoned = false, trainingJustCompleted = false, rawWon = false) {
    const overlay = document.getElementById('career-result-overlay');
    if (!overlay) return;

    const titleEl = document.getElementById('result-title');
    const scorePill = document.getElementById('result-score-pill');
    const trophyBox = document.getElementById('result-trophy-box');
    const deltaEl = document.getElementById('result-delta');
    const totalEl = document.getElementById('result-total');
    const streakBadge = document.getElementById('result-streak-badge');
    const protectedBadge = document.getElementById('result-protected-badge');
    const unlockBox = document.getElementById('result-unlock-box');
    const unlockIcon = document.getElementById('result-unlock-icon');
    const unlockTitle = document.getElementById('result-unlock-title');
    const unlockName = document.getElementById('result-unlock-name');
    const progressWrap = document.getElementById('result-progress-wrapper');
    const progressFill = document.getElementById('result-progress-fill');
    const progressText = document.getElementById('result-progress-text');
    const btnAgain = document.getElementById('btn-result-again');

    const arenaObj = window.CareerSystem ? CareerSystem.getArenaById(this.arena) : null;
    const arenaLabel = arenaObj ? `${arenaObj.icon} ${arenaObj.name}` : this.arena;

    if (streakBadge) streakBadge.style.display = 'none';
    if (protectedBadge) protectedBadge.style.display = 'none';
    if (unlockBox) {
      unlockBox.style.display = 'none';
      unlockBox.classList.remove('legends');
    }
    const powerUnlockBox = document.getElementById('result-power-unlock-box');
    if (powerUnlockBox) powerUnlockBox.style.display = 'none';

    if (trainingJustCompleted) {
      if (titleEl) titleEl.innerText = '🎓 TREINAMENTO CONCLUÍDO!';
      if (scorePill) scorePill.innerText = `${this.scorePlayer} x ${this.scoreCpu} • ${arenaLabel}`;
      if (trophyBox) trophyBox.style.display = 'flex';
      if (deltaEl) {
        deltaEl.className = 'result-delta neutral';
        deltaEl.innerText = '0 🏆';
      }
      if (totalEl) totalEl.innerText = 'Total: 0 Troféus';
      if (unlockBox) {
        unlockBox.style.display = 'flex';
        if (unlockIcon) unlockIcon.innerText = '🏆';
        if (unlockTitle) unlockTitle.innerText = 'MODO CARREIRA LIBERADO!';
        if (unlockName) unlockName.innerText = 'Você começou sua jornada no Quintal dos Craques!';
      }
      const prog = window.CareerSystem ? CareerSystem.getArenaProgress(0) : null;
      if (progressWrap && prog) {
        progressWrap.style.display = 'block';
        if (progressFill) progressFill.style.width = '0%';
        if (progressText) progressText.innerText = `0 / ${prog.next.minTrophies} troféus para ${prog.next.icon} ${prog.next.name}`;
      }
      if (btnAgain) btnAgain.innerText = '🏆 INICIAR CARREIRA';
      overlay.style.display = 'flex';
      return;
    }

    if (this.gameMode === 'training' || !outcome) {
      if (titleEl) titleEl.innerText = rawWon ? '🎯 VITÓRIA NO TREINO!' : '🎯 TREINO FINALIZADO';
      if (scorePill) scorePill.innerText = `${this.scorePlayer} x ${this.scoreCpu} • ${arenaLabel}`;
      if (trophyBox) trophyBox.style.display = 'flex';
      if (deltaEl) {
        deltaEl.className = 'result-delta neutral';
        deltaEl.innerText = 'TREINO';
      }
      if (totalEl) totalEl.innerText = 'Não altera troféus nem sequência';
      if (progressWrap) progressWrap.style.display = 'none';
      if (btnAgain) btnAgain.innerText = '▶ TREINAR NOVAMENTE';
      overlay.style.display = 'flex';
      return;
    }

    // Modo Carreira
    if (titleEl) {
      if (abandoned) titleEl.innerText = '⚠️ PARTIDA ABANDONADA';
      else titleEl.innerText = outcome.won ? '🏆 VITÓRIA NA CARREIRA!' : '💔 DERROTA NA CARREIRA';
    }
    if (scorePill) {
      scorePill.innerText = abandoned
        ? `Abandono contado como derrota • ${arenaLabel}`
        : `${this.scorePlayer} x ${this.scoreCpu} • ${arenaLabel}`;
    }
    if (trophyBox) trophyBox.style.display = 'flex';
    if (deltaEl) {
      if (outcome.delta > 0) {
        deltaEl.className = 'result-delta gain';
        deltaEl.innerText = `+${outcome.delta} 🏆`;
      } else if (outcome.delta < 0) {
        deltaEl.className = 'result-delta loss';
        deltaEl.innerText = `${outcome.delta} 🏆`;
      } else {
        deltaEl.className = 'result-delta neutral';
        deltaEl.innerText = `0 🏆`;
      }
    }
    if (totalEl) {
      this.animateTrophyNumber(totalEl, outcome.previousTrophies, outcome.newTrophies, ' Troféus');
    }

    if (outcome.streakTriggered && streakBadge) {
      streakBadge.style.display = 'block';
    }
    if (outcome.isProtected && protectedBadge) {
      protectedBadge.innerText = `🛡️ ARENA PROTEGIDA! Seus troféus não caem abaixo de ${outcome.protectionFloor} 🏆.`;
      protectedBadge.style.display = 'block';
    }

    if (outcome.arenaUnlocked && unlockBox) {
      unlockBox.style.display = 'flex';
      if (outcome.reachedLegends) {
        unlockBox.classList.add('legends');
        if (unlockIcon) unlockIcon.innerText = '👑';
        if (unlockTitle) unlockTitle.innerText = 'CONQUISTA MÁXIMA ALCANÇADA!';
        if (unlockName) unlockName.innerText = '🏆 ARENA DAS LENDAS! Você chegou ao topo do Futmesa!';
      } else {
        if (unlockIcon) unlockIcon.innerText = outcome.newArena.icon;
        if (unlockTitle) unlockTitle.innerText = 'NOVA ARENA DESBLOQUEADA!';
        if (unlockName) unlockName.innerText = `${outcome.newArena.name} (${outcome.newArena.minTrophies} 🏆)`;
      }

      if (window.PowerSystem && powerUnlockBox) {
        const unlockedPower = PowerSystem.getPowerForArena(outcome.newArena.id);
        if (unlockedPower) {
          powerUnlockBox.style.display = 'flex';
          const pIcon = document.getElementById('result-power-unlock-icon');
          const pName = document.getElementById('result-power-unlock-name');
          const pDesc = document.getElementById('result-power-unlock-desc');
          const pCtrl = document.getElementById('result-power-unlock-controls');
          if (pIcon) pIcon.innerText = unlockedPower.icon;
          if (pName) pName.innerText = unlockedPower.name;
          if (pDesc) pDesc.innerText = unlockedPower.description;
          if (pCtrl) pCtrl.innerText = `💻 PC: ${unlockedPower.pcHint} • 📱 Celular: ${unlockedPower.mobileHint}`;
        }
      }
    }

    if (progressWrap && outcome.progress) {
      progressWrap.style.display = 'block';
      if (progressFill) progressFill.style.width = `${outcome.progress.percent.toFixed(1)}%`;
      if (progressText) {
        progressText.innerText = outcome.progress.isMaxArena
          ? `👑 Nível máximo! ${outcome.newTrophies} troféus acumulados.`
          : `${outcome.newTrophies} / ${outcome.progress.next.minTrophies} troféus para ${outcome.progress.next.icon} ${outcome.progress.next.name}`;
      }
    }

    if (btnAgain) {
      btnAgain.innerText = outcome.arenaUnlocked
        ? `▶ JOGAR EM ${outcome.newArena.shortName.toUpperCase()}`
        : '▶ PRÓXIMA PARTIDA';
    }
    overlay.style.display = 'flex';
  }

  openTrophyRoad() {
    if (!this.account || !this.account.career || !window.CareerSystem) return;
    const startOverlay = document.getElementById('start-overlay');
    const roadOverlay = document.getElementById('trophy-road-overlay');
    const listEl = document.getElementById('trophy-road-list');
    const totalEl = document.getElementById('trophy-road-total');
    const scrollEl = document.getElementById('trophy-road-scroll');
    if (!roadOverlay || !listEl) return;

    if (startOverlay) startOverlay.style.display = 'none';

    const career = this.account.career;
    const trophies = career.trophies;
    const currentArena = CareerSystem.getArenaForTrophies(trophies);
    if (totalEl) totalEl.innerText = `🏆 ${trophies} Troféus`;

    const arenasDesc = [...CareerSystem.getArenas()].reverse(); // Topo (6) até Base (1)
    listEl.innerHTML = '';

    arenasDesc.forEach((arena, idx) => {
      const isCurrent = arena.id === currentArena.id;
      const isUnlocked = career.unlockedArenas.includes(arena.id) || trophies >= arena.minTrophies;

      const node = document.createElement('div');
      node.className = `trophy-road-node ${isCurrent ? 'current' : (isUnlocked ? 'unlocked' : 'locked')}`;
      if (isCurrent) node.id = 'trophy-road-current-node';

      const statusClass = isCurrent ? 'current' : (isUnlocked ? 'done' : 'locked');
      const statusText = isCurrent ? '📍 VOCÊ ESTÁ AQUI' : (isUnlocked ? '✅ Conquistada' : '🔒 Bloqueada');

      node.innerHTML = `
        <div class="trophy-road-art" style="background: ${arena.bgGradient};">${isUnlocked ? arena.icon : '🔒'}</div>
        <div class="trophy-road-info">
          <div class="trophy-road-title-row">
            <span class="trophy-road-name">Arena ${arena.index}: ${arena.name}</span>
            <span class="trophy-road-req">🏆 ${arena.minTrophies}+</span>
          </div>
          <div class="trophy-road-desc">${arena.description} • IA: <strong>${arena.difficultyLabel}</strong></div>
        </div>
        <div class="trophy-road-status ${statusClass}">${statusText}</div>
      `;
      listEl.appendChild(node);

      // Barra conectora vertical entre esta arena (superior) e a arena abaixo dela
      if (idx < arenasDesc.length - 1) {
        const lowerArena = arenasDesc[idx + 1];
        const span = Math.max(1, arena.minTrophies - lowerArena.minTrophies);
        const filled = Math.max(0, Math.min(span, trophies - lowerArena.minTrophies));
        const pct = (filled / span) * 100;

        const conn = document.createElement('div');
        conn.className = 'trophy-road-connector';
        conn.innerHTML = `
          <div class="trophy-road-bar-bg">
            <div class="trophy-road-bar-fill" style="height: ${pct.toFixed(1)}%;"></div>
          </div>
          <span class="trophy-road-span-label">${lowerArena.minTrophies} → ${arena.minTrophies} 🏆 (${filled}/${span})</span>
        `;
        listEl.appendChild(conn);
      }
    });

    roadOverlay.style.display = 'flex';
    setTimeout(() => {
      const currentNode = document.getElementById('trophy-road-current-node');
      if (currentNode && scrollEl) {
        currentNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  }

  // --- SISTEMA DE PODERES ESPECIAIS ---
  getActiveMatchPower() {
    if (this.isOnline || this.gameMode !== 'career' || !window.PowerSystem) return null;
    const arenaPower = PowerSystem.getPowerForArena(this.arena);
    if (!arenaPower) return null; // Quintal, Praia e Lendas não exibem poder
    if (this.account && this.account.career && this.account.career.selectedPower) {
      const selected = PowerSystem.getPowerById(this.account.career.selectedPower);
      if (selected && PowerSystem.isPowerUnlocked(this.account.career, selected.id)) {
        return selected;
      }
    }
    return arenaPower;
  }

  resetMatchPowerState() {
    this.armedPower = null;
    this.ballTrailType = null;
    this.ballTrailTimer = 0;
    this.activePower = this.getActiveMatchPower();
    this.powerCharges = this.activePower
      ? ((window.POWERS_CONFIG && POWERS_CONFIG.maxUsesPerMatch) || 3)
      : 0;
    this.setupPowerButtonEvents();
    this.updatePowerUI();
  }

  setupPowerButtonEvents() {
    if (this._powerEventsBound) return;
    this._powerEventsBound = true;
    const hudBtn = document.getElementById('hud-power-btn');
    const touchBtn = document.getElementById('btn-touch-power');
    if (hudBtn) {
      hudBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.activatePower();
      });
    }
    if (touchBtn) {
      touchBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.activatePower();
      }, { passive: false });
      touchBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.activatePower();
      });
    }
  }

  updatePowerUI() {
    const hudBtn = document.getElementById('hud-power-btn');
    const hudIcon = document.getElementById('hud-power-icon');
    const hudName = document.getElementById('hud-power-name');
    const hudKey = document.getElementById('hud-power-key');
    const hudCount = document.getElementById('hud-power-count');

    const touchBtn = document.getElementById('btn-touch-power');
    const touchIcon = document.getElementById('touch-power-icon');
    const touchLabel = document.getElementById('touch-power-label');
    const touchCount = document.getElementById('touch-power-count');

    const showPower = Boolean(this.activePower && this.isMatchActive && !this.isOnline && this.gameMode === 'career');
    if (!showPower) {
      if (hudBtn) hudBtn.classList.remove('visible', 'armed', 'depleted');
      if (touchBtn) touchBtn.classList.remove('visible', 'armed', 'depleted');
      return;
    }

    const maxUses = (window.POWERS_CONFIG && POWERS_CONFIG.maxUsesPerMatch) || 3;
    const usedCount = Math.max(0, maxUses - this.powerCharges);
    const isArmed = Boolean(this.armedPower === this.activePower.id);
    const isDepleted = this.powerCharges <= 0 && !isArmed;

    if (hudBtn) {
      hudBtn.classList.toggle('visible', !this.isTouchDevice);
      hudBtn.classList.toggle('armed', isArmed);
      hudBtn.classList.toggle('depleted', isDepleted);
    }
    if (hudIcon) hudIcon.innerText = this.activePower.icon;
    if (hudName) hudName.innerText = isArmed ? `${this.activePower.name} (ATIVO)` : this.activePower.name;
    if (hudKey) hudKey.innerText = isArmed ? 'Acerte a bola!' : `Tecla [C] • Restam ${this.powerCharges}`;
    if (hudCount) hudCount.innerText = `Usos: ${usedCount}/${maxUses}`;

    if (touchBtn) {
      touchBtn.classList.toggle('visible', true);
      touchBtn.classList.toggle('armed', isArmed);
      touchBtn.classList.toggle('depleted', isDepleted);
    }
    if (touchIcon) touchIcon.innerText = this.activePower.icon;
    if (touchLabel) touchLabel.innerText = isArmed ? 'Ativo!' : 'Poder';
    if (touchCount) touchCount.innerText = String(this.powerCharges);
  }

  activatePower() {
    if (!this.isMatchActive || this.isPaused || this.roundOver || this.isOnline) return;
    if (this.gameMode !== 'career' || !this.activePower) return;
    if (this.armedPower) return; // Não acumulativo enquanto já estiver armado
    if (this.powerCharges <= 0) return;

    const power = this.activePower;
    if (power.type === 'instant' && power.id === 'teleport') {
      this.powerCharges -= 1;
      this.executeTeleportPower();
      this.updatePowerUI();
      return;
    }

    if (power.type === 'armed_kick') {
      this.powerCharges -= 1;
      this.armedPower = power.id;
      this.showBanner(`${power.icon} ${power.name.toUpperCase()} ATIVADO!`, 'Acerte a bola para disparar!');
      this.updatePowerUI();
    }
  }

  executeTeleportPower() {
    const tableHalf = CONFIG.tableLength / 2;
    const tableLimitX = CONFIG.tableWidth / 2 + 0.45;
    const oldPos = this.playerPos.clone();

    let targetX = Math.max(-4.5, Math.min(4.5, this.ball.position.x));
    let targetZ = Math.max(0.5, Math.min(tableHalf + 2.5, this.ball.position.z + 0.35));

    // Garante que o jogador não fique preso dentro da mesa
    if (Math.abs(targetX) < tableLimitX) {
      targetZ = Math.max(tableHalf + 0.38, targetZ);
    }

    this.spawnPowerParticles(oldPos.clone().add(new THREE.Vector3(0, 0.9, 0)), 0xa855f7, 20, 2.8);
    this.playerPos.set(targetX, 0, targetZ);
    this.playerMesh.position.copy(this.playerPos);
    this.spawnPowerParticles(this.playerPos.clone().add(new THREE.Vector3(0, 0.9, 0)), 0x38bdf8, 22, 3.2);

    sounds.playTeleport();
    this.showBanner('🌀 TELETRANSPORTE!', 'Posição alcançada instantaneamente!');
  }

  spawnPowerParticles(origin, colorHex, count = 16, speedScale = 3.0) {
    if (!this.scene) return;
    const geom = new THREE.SphereGeometry(0.065, 6, 6);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.95 });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.copy(origin);
      this.scene.add(mesh);
      const angle = Math.random() * Math.PI * 2;
      const spd = (0.4 + Math.random() * 0.8) * speedScale;
      this.powerParticles.push({
        mesh,
        vel: new THREE.Vector3(Math.cos(angle) * spd, (0.4 + Math.random() * 1.1) * speedScale * 0.55, Math.sin(angle) * spd),
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7
      });
    }
  }

  updatePowerEffects(dt) {
    if (this.ballTrailTimer > 0 && this.ballTrailType) {
      this.ballTrailTimer -= dt;
      this.ballTrailSpawnAccum += dt;
      if (this.ballTrailSpawnAccum >= 0.025) {
        this.ballTrailSpawnAccum = 0;
        const color = (this.ballTrailType === 'fire') ? 0xf97316 : 0x7dd3fc;
        this.spawnPowerParticles(this.ball.position, color, 2, 0.9);
      }
      if (this.ballTrailTimer <= 0) {
        this.ballTrailType = null;
      }
    }

    for (let i = this.powerParticles.length - 1; i >= 0; i--) {
      const p = this.powerParticles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        if (p.mesh.material) p.mesh.material.dispose();
        this.powerParticles.splice(i, 1);
        continue;
      }
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.material.opacity = Math.max(0, p.life / p.maxLife);
      const s = Math.max(0.2, p.life / p.maxLife);
      p.mesh.scale.set(s, s, s);
    }
  }

  renderPowerSelector() {
    const widget = document.getElementById('power-selector-widget');
    const listEl = document.getElementById('power-widget-list');
    if (!widget || !listEl || !window.PowerSystem || !this.account || !this.account.career) return;

    const career = this.account.career;
    const unlocked = PowerSystem.getUnlockedPowers(career);
    widget.classList.add('visible');
    listEl.innerHTML = '';

    if (unlocked.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'power-widget-empty';
      empty.innerText = 'Nenhum poder desbloqueado ainda. Alcance 300 🏆 (Desafio das Ruas) para liberar o Teletransporte!';
      listEl.appendChild(empty);
      return;
    }

    unlocked.forEach((power) => {
      const isSelected = career.selectedPower === power.id || (!career.selectedPower && PowerSystem.getPowerForArena(career.currentArena)?.id === power.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `power-option-btn ${isSelected ? 'selected' : ''}`;
      btn.innerHTML = `<span style="font-size:18px;">${power.icon}</span><span>${power.name}</span>`;
      btn.addEventListener('click', () => {
        career.selectedPower = power.id;
        this.saveAccount();
        this.renderPowerSelector();
      });
      listEl.appendChild(btn);
    });
  }

  // --- TUTORIAL INTERATIVO (TREINO OBRIGATÓRIO E ABA TREINO) ---
  startInteractiveTutorial(standalone = false) {
    this.tutorialActive = true;
    this.tutorialStandalone = Boolean(standalone);
    this.tutorialStep = 0;
    this.tutorialMoveTime = 0;
    this.updateTutorialHUD();
    const card = document.getElementById('tutorial-hud-card');
    if (card) card.classList.add('visible');
  }

  stopInteractiveTutorial() {
    this.tutorialActive = false;
    this.tutorialStep = 0;
    this.tutorialMoveTime = 0;
    const card = document.getElementById('tutorial-hud-card');
    if (card) card.classList.remove('visible');
  }

  advanceTutorialStep(nextStep) {
    if (!this.tutorialActive) return;
    this.tutorialStep = nextStep;
    sounds.playPointCheer();
    this.updateTutorialHUD();
  }

  updateTutorialHUD() {
    const pill = document.getElementById('tutorial-step-pill');
    const title = document.getElementById('tutorial-hud-title');
    const desc = document.getElementById('tutorial-hud-desc');
    const fill = document.getElementById('tutorial-progress-fill');
    if (!pill || !title || !desc || !fill) return;

    const kServe = this.formatKeyLabel(this.settings.keybinds.serve);
    const kControl = this.formatKeyLabel(this.settings.keybinds.control);
    const kKick = this.formatKeyLabel(this.settings.keybinds.kick);

    const steps = [
      {
        title: '1. Movimentação na Quadra',
        desc: this.isTouchDevice
          ? 'Use o joystick na tela para se movimentar pela quadra.'
          : 'Use as teclas W A S D ou Setas para se movimentar pela quadra.'
      },
      {
        title: '2. Saque Inicial',
        desc: this.isTouchDevice
          ? 'Toque no botão 🚀 Saque para lançar a bola na mesa.'
          : `Pressione [${kServe}] para sacar a bola na mesa adversária.`
      },
      {
        title: '3. Ajeitar a Bola no Ar',
        desc: this.isTouchDevice
          ? 'Quando a bola voltar para o seu lado, toque em ⚽ Ajeitar para levantar no ar.'
          : `Quando a bola voltar para o seu lado, pressione [${kControl}] para ajeitar no ar.`
      },
      {
        title: '4. Chute Final',
        desc: this.isTouchDevice
          ? 'Agora toque em 🎯 Chutar perto da bola para finalizar na mesa!'
          : `Agora pressione [${kKick}] perto da bola para chutar na mesa adversária!`
      }
    ];

    const idx = Math.max(0, Math.min(steps.length - 1, this.tutorialStep));
    pill.innerText = `Tutorial • Passo ${idx + 1} de ${steps.length}`;
    title.innerText = steps[idx].title;
    desc.innerText = steps[idx].desc;
    fill.style.width = `${((idx + 1) / steps.length) * 100}%`;
    this.updateTutorialDynamicPhrase();
  }

  updateTutorialDynamicPhrase() {
    if (!this.tutorialActive) return;
    const phraseEl = document.getElementById('tutorial-action-phrase');
    if (!phraseEl) return;

    const kServe = this.formatKeyLabel(this.settings.keybinds.serve);
    const kControl = this.formatKeyLabel(this.settings.keybinds.control);
    const kKick = this.formatKeyLabel(this.settings.keybinds.kick);

    let phrase = '';
    if (this.tutorialStep === 0) {
      phrase = this.isTouchDevice
        ? '👉 ARRASTE O JOYSTICK NA TELA PARA ANDAR PELA QUADRA!'
        : '👉 ANDE PELA QUADRA USANDO W, A, S, D (OU SETAS)!';
    } else if (this.tutorialStep === 1) {
      if (this.isWaitingServe && this.server === 'player') {
        phrase = this.isTouchDevice
          ? '👉 TOQUE NO BOTÃO 🚀 SAQUE PARA SACAR!'
          : `👉 PRESSIONE [${kServe}] PARA SACAR A BOLA NA MESA!`;
      } else {
        phrase = '⏳ AGUARDE O PRÓXIMO SAQUE PARA SACAR...';
      }
    } else if (this.tutorialStep === 2) {
      if (this.isWaitingServe && this.server === 'player') {
        phrase = this.isTouchDevice
          ? '👉 TOQUE EM 🚀 SAQUE PARA COLOCAR A BOLA EM JOGO!'
          : `👉 APERTE [${kServe}] PARA SACAR E DEPOIS AJEITAR A VOLTA!`;
      } else if (this.ball.position.z > 0.05) {
        phrase = this.isTouchDevice
          ? '👉 CHEGUE PERTO DA BOLA E TOQUE EM ⚽ AJEITAR!'
          : `👉 CHEGUE PERTO DA BOLA E APERTE [${kControl}] PARA AJEITAR NO AR!`;
      } else {
        phrase = '⏳ AGUARDE A BOLA VOLTAR PARA O SEU LADO DA QUADRA...';
      }
    } else if (this.tutorialStep === 3) {
      if (this.isWaitingServe && this.server === 'player') {
        phrase = this.isTouchDevice
          ? '👉 TOQUE EM 🚀 SAQUE PARA COLOCAR A BOLA EM JOGO!'
          : `👉 APERTE [${kServe}] PARA SACAR E DEPOIS CHUTAR!`;
      } else if (this.ball.position.z > 0.05) {
        phrase = this.isTouchDevice
          ? '👉 AGORA TOQUE EM 🎯 CHUTAR PERTO DA BOLA!'
          : `👉 AGORA APERTE [${kKick}] PERTO DA BOLA PARA CHUTAR NA MESA!`;
      } else {
        phrase = '⏳ PREPARE-SE! QUANDO A BOLA VOLTAR, CHUTE PARA FINALIZAR!';
      }
    }

    if (phraseEl.innerText !== phrase) {
      phraseEl.innerText = phrase;
    }
  }

  completeInteractiveTutorial() {
    if (!this.tutorialActive) return;
    this.tutorialActive = false;
    sounds.playPointCheer();

    const card = document.getElementById('tutorial-hud-card');
    if (card) card.classList.remove('visible');

    if (this.tutorialStandalone) {
      this.showBanner('🎓 TUTORIAL CONCLUÍDO!', 'Você dominou movimentação, saque, domínio e chute!');
      setTimeout(() => {
        this.isMatchActive = false;
        if (document.pointerLockElement === this.canvas && document.exitPointerLock) {
          document.exitPointerLock();
        }
        const mobileControls = document.getElementById('mobile-controls');
        if (mobileControls) mobileControls.classList.remove('visible');
        this.showCareerResultOverlay(null, false, false, true);
      }, 1500);
    } else {
      this.showBanner('🎓 TUTORIAL CONCLUÍDO!', 'Continue jogando a partida de estreia para liberar o Modo Carreira!');
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.futmesaGame = new FutmesaGame();
});

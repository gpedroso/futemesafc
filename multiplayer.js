// --- GERENCIADOR DE MULTIPLAYER ONLINE (PeerJS WebRTC + MQTT Descoberta de Salas) ---
class MultiplayerManager {
  constructor(game) {
    this.game = game;
    this.peer = null;
    this.conn = null;
    this.mqttClient = null;
    this.publicRooms = new Map();

    this.role = null; // 'host' | 'guest'
    this.roomCode = null;
    this.isPublic = true;
    this.arena = 'gym';
    this.playerName = (game && typeof game.getPlayerNick === 'function') ? game.getPlayerNick() : 'Jogador';

    this.inLobby = false;
    this.inMatch = false;
    this.reconnectTimer = null;
    this.reconnectAttempts = 0;
    this.heartbeatTimer = null;
    this.pingTimer = null;
    this.myPing = 0;
    this.remotePing = 0;

    this.lobbyState = {
      hostName: this.playerName,
      hostReady: false,
      guestName: '',
      guestReady: false,
      guestConnected: false,
      hostPing: 0,
      guestPing: 0
    };

    this.roomTopicPrefix = 'futmesa-pro-lucas/rooms/';
    this.iceConfig = {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' },
        { urls: 'stun:global.stun.twilio.com:3478' }
      ]
    };
  }

  generateCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }

  getPlayerName() {
    const input = document.getElementById('mp-player-name');
    const fallback = (this.game && typeof this.game.getPlayerNick === 'function') ? this.game.getPlayerNick() : 'Jogador';
    const val = (input && input.value ? input.value.trim() : '') || fallback;
    this.playerName = val.slice(0, 14);
    return this.playerName;
  }

  setStatus(text, isLobby = false) {
    const el = document.getElementById(isLobby ? 'lobby-status-text' : 'mp-status-text');
    if (el) el.innerText = text;
  }

  showNetToast(msg, visible = true) {
    const toast = document.getElementById('net-status-toast');
    if (!toast) return;
    if (msg) toast.innerText = msg;
    toast.style.display = visible ? 'block' : 'none';
  }

  // --- DESCOBERTA DE SALAS PÚBLICAS (MQTT over WSS) ---
  connectDiscovery() {
    if (this.mqttClient && this.mqttClient.connected) return;
    if (typeof mqtt === 'undefined') return;

    const brokers = [
      'wss://broker.emqx.io:8084/mqtt',
      'wss://broker.hivemq.com:8884/mqtt'
    ];
    let brokerIdx = 0;

    const tryConnect = () => {
      if (this.mqttClient) {
        try { this.mqttClient.end(true); } catch (e) {}
      }
      const client = mqtt.connect(brokers[brokerIdx], {
        clientId: 'futmesa_' + Math.random().toString(16).slice(2, 10),
        connectTimeout: 5000,
        reconnectPeriod: 6000
      });
      this.mqttClient = client;

      client.on('connect', () => {
        client.subscribe(this.roomTopicPrefix + '+', { qos: 0 });
        this.renderPublicRooms();
      });

      client.on('message', (topic, message) => {
        const code = topic.replace(this.roomTopicPrefix, '');
        const raw = message.toString();
        if (!raw) {
          this.publicRooms.delete(code);
          this.renderPublicRooms();
          return;
        }
        try {
          const data = JSON.parse(raw);
          if (!data.open) {
            this.publicRooms.delete(code);
          } else {
            this.publicRooms.set(code, data);
          }
          this.renderPublicRooms();
        } catch (e) {}
      });

      client.on('error', () => {
        if (brokerIdx + 1 < brokers.length) {
          brokerIdx++;
          tryConnect();
        }
      });
    };

    tryConnect();
  }

  publishPublicRoom(open = true) {
    if (!this.mqttClient || !this.mqttClient.connected || !this.roomCode) return;
    const topic = this.roomTopicPrefix + this.roomCode;
    if (!open || !this.isPublic) {
      this.mqttClient.publish(topic, '', { retain: true });
      return;
    }
    const payload = JSON.stringify({
      code: this.roomCode,
      hostName: this.lobbyState.hostName,
      arena: this.arena,
      players: this.lobbyState.guestConnected ? 2 : 1,
      maxPlayers: 2,
      open: !this.inMatch && !this.lobbyState.guestConnected,
      ts: Date.now()
    });
    this.mqttClient.publish(topic, payload, { retain: true });
  }

  renderPublicRooms() {
    const listEl = document.getElementById('public-rooms-list');
    if (!listEl) return;
    const now = Date.now();
    const activeRooms = [];
    this.publicRooms.forEach((room, code) => {
      if (room.open && (now - (room.ts || 0)) < 25000) {
        activeRooms.push(room);
      } else if ((now - (room.ts || 0)) >= 25000) {
        this.publicRooms.delete(code);
      }
    });

    if (activeRooms.length === 0) {
      listEl.innerHTML = '<div style="color:#94a3b8;font-size:12px;">Nenhuma sala pública aberta no momento. Crie uma!</div>';
      return;
    }

    listEl.innerHTML = '';
    activeRooms.sort((a, b) => (b.ts || 0) - (a.ts || 0)).forEach((room) => {
      const item = document.createElement('div');
      item.className = 'public-room-item';
      const arenaLabels = {
        backyard: '🏡 Quintal dos Craques',
        beach: '🏖️ Praia',
        street: '🏙️ Desafio das Ruas',
        gym: '🏟️ Ginásio Olímpico',
        airplane: '✈️ Desafio nas Alturas',
        legends: '🏆 Arena das Lendas'
      };
      const arenaLabel = arenaLabels[room.arena] || '🏟️ Ginásio';
      item.innerHTML = `
        <div class="public-room-meta">
          <strong>${this.escapeHtml(room.hostName)} <span style="color:#fbbf24;">(${room.code})</span></strong>
          <small>${arenaLabel} • ${room.players}/2 jogadores</small>
        </div>
        <button class="mp-action-btn green" type="button" style="padding:7px 12px;font-size:11px;">Entrar</button>
      `;
      item.querySelector('button').addEventListener('click', () => {
        this.joinRoom(room.code);
      });
      listEl.appendChild(item);
    });
  }

  escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // --- CRIAR / ENTRAR NA SALA (PeerJS WebRTC) ---
  createRoom(isPublic, arena) {
    if (typeof Peer === 'undefined') {
      this.setStatus('Erro: biblioteca PeerJS não carregada. Verifique sua internet.');
      return;
    }
    this.cleanupPeer();
    this.role = 'host';
    this.isPublic = isPublic;
    this.arena = arena;
    this.roomCode = this.generateCode();
    const myName = this.getPlayerName();

    this.lobbyState = {
      hostName: myName,
      hostReady: false,
      guestName: '',
      guestReady: false,
      guestConnected: false,
      hostPing: 0,
      guestPing: 0
    };

    this.setStatus('Criando sala online...');
    const peerId = 'futmesa-pro-lucas-' + this.roomCode;
    this.peer = new Peer(peerId, { config: this.iceConfig, debug: 1 });

    this.peer.on('open', () => {
      this.inLobby = true;
      this.inMatch = false;
      this.openLobbyUI();
      this.setStatus(
        isPublic
          ? 'Sala pública criada! Aguardando desafiante...'
          : 'Sala privada criada! Envie o código para seu amigo.',
        true
      );
      if (isPublic) {
        this.connectDiscovery();
        this.publishPublicRoom(true);
        clearInterval(this.heartbeatTimer);
        this.heartbeatTimer = setInterval(() => this.publishPublicRoom(true), 5000);
      }
    });

    this.peer.on('connection', (conn) => {
      if (this.conn && this.conn.open && !this.inMatch) {
        conn.close();
        return;
      }
      this.attachConnection(conn);
    });

    this.peer.on('disconnected', () => {
      if (this.peer && !this.peer.destroyed) {
        this.peer.reconnect();
      }
    });

    this.peer.on('error', (err) => {
      if (err && err.type === 'unavailable-id') {
        this.createRoom(isPublic, arena);
        return;
      }
      this.setStatus('Erro de conexão: ' + (err.message || err.type || 'tente novamente'), this.inLobby);
    });
  }

  joinRoom(codeInput) {
    if (typeof Peer === 'undefined') {
      this.setStatus('Erro: biblioteca PeerJS não carregada. Verifique sua internet.');
      return;
    }
    const cleanCode = String(codeInput || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleanCode.length < 4) {
      this.setStatus('Digite um código de sala válido.');
      return;
    }

    this.cleanupPeer();
    this.role = 'guest';
    this.roomCode = cleanCode;
    this.reconnectAttempts = 0;
    const myName = this.getPlayerName();
    this.lobbyState = {
      hostName: 'Anfitrião',
      hostReady: false,
      guestName: myName,
      guestReady: false,
      guestConnected: false,
      hostPing: 0,
      guestPing: 0
    };

    this.setStatus(`Conectando à sala ${cleanCode}...`);
    this.peer = new Peer(undefined, { config: this.iceConfig, debug: 1 });

    this.peer.on('open', () => {
      const conn = this.peer.connect('futmesa-pro-lucas-' + cleanCode, { reliable: true });
      this.attachConnection(conn);
    });

    this.peer.on('disconnected', () => {
      if (this.peer && !this.peer.destroyed) {
        this.peer.reconnect();
      }
    });

    this.peer.on('error', (err) => {
      const msg = (err && err.type === 'peer-unavailable')
        ? `Sala ${cleanCode} não encontrada ou já fechada.`
        : 'Falha ao conectar. Tente novamente.';
      this.setStatus(msg, this.inLobby);
    });
  }

  attachConnection(conn) {
    this.conn = conn;

    conn.on('open', () => {
      this.reconnectAttempts = 0;
      clearTimeout(this.reconnectTimer);
      this.showNetToast('', false);

      if (this.role === 'guest') {
        this.inLobby = true;
        this.openLobbyUI();
        this.send({ type: 'hello', name: this.playerName, reconnecting: this.inMatch });
        this.setStatus('Conectado ao anfitrião!', true);
      } else {
        this.lobbyState.guestConnected = true;
        this.publishPublicRoom(false);
        this.sendLobbySync();
        if (this.inMatch) {
          this.send({
            type: 'start',
            arena: this.arena,
            hostName: this.lobbyState.hostName,
            guestName: this.lobbyState.guestName
          });
        }
      }

      this.startPingLoop();
    });

    conn.on('data', (msg) => {
      this.handleMessage(msg);
    });

    conn.on('close', () => {
      this.stopPingLoop();
      if (this.role === 'host') {
        this.lobbyState.guestConnected = false;
        this.lobbyState.guestReady = false;
        if (this.inMatch) {
          this.showNetToast('Adversário desconectou. Aguardando reconexão...', true);
        } else if (this.inLobby) {
          this.setStatus('Desafiante saiu. Aguardando conexão...', true);
          this.updateLobbyUI();
          if (this.isPublic) this.publishPublicRoom(true);
        }
      } else if (this.role === 'guest' && (this.inMatch || this.inLobby)) {
        this.attemptGuestReconnect();
      }
    });
  }

  attemptGuestReconnect() {
    if (this.reconnectAttempts >= 6 || !this.peer || this.peer.destroyed || !this.roomCode) {
      this.showNetToast('Conexão perdida com o anfitrião.', true);
      return;
    }
    this.reconnectAttempts++;
    this.showNetToast(`Reconectando (${this.reconnectAttempts}/6)...`, true);
    clearTimeout(this.reconnectTimer);
    this.reconnectTimer = setTimeout(() => {
      if (!this.peer || this.peer.destroyed) return;
      const conn = this.peer.connect('futmesa-pro-lucas-' + this.roomCode, { reliable: true });
      this.attachConnection(conn);
    }, 2000);
  }

  startPingLoop() {
    this.stopPingLoop();
    this.pingTimer = setInterval(() => {
      if (this.conn && this.conn.open) {
        this.send({ type: 'ping', t: performance.now() });
      }
    }, 1500);
  }

  stopPingLoop() {
    clearInterval(this.pingTimer);
    this.pingTimer = null;
  }

  send(data) {
    if (this.conn && this.conn.open) {
      try {
        this.conn.send(data);
      } catch (e) {}
    }
  }

  handleMessage(msg) {
    if (!msg || !msg.type) return;

    if (msg.type === 'ping') {
      this.send({ type: 'pong', t: msg.t });
      return;
    }
    if (msg.type === 'pong') {
      this.myPing = Math.max(1, Math.round(performance.now() - msg.t));
      if (this.role === 'host') {
        this.lobbyState.hostPing = this.myPing;
        this.sendLobbySync();
      } else {
        this.send({ type: 'pingReport', ping: this.myPing });
      }
      this.updatePingHUD();
      return;
    }
    if (msg.type === 'pingReport' && this.role === 'host') {
      this.remotePing = msg.ping;
      this.lobbyState.guestPing = msg.ping;
      this.sendLobbySync();
      this.updatePingHUD();
      return;
    }

    if (msg.type === 'hello' && this.role === 'host') {
      this.lobbyState.guestName = msg.name || 'Desafiante';
      this.lobbyState.guestConnected = true;
      this.setStatus(`${this.lobbyState.guestName} entrou na sala!`, true);
      this.sendLobbySync();
      this.updateLobbyUI();
      if (this.inMatch && msg.reconnecting) {
        this.send({
          type: 'start',
          arena: this.arena,
          hostName: this.lobbyState.hostName,
          guestName: this.lobbyState.guestName
        });
      }
      return;
    }

    if (msg.type === 'ready' && this.role === 'host') {
      this.lobbyState.guestReady = !!msg.ready;
      this.sendLobbySync();
      this.updateLobbyUI();
      return;
    }

    if (msg.type === 'lobby' && this.role === 'guest') {
      Object.assign(this.lobbyState, msg.state);
      this.arena = msg.arena || this.arena;
      this.remotePing = this.lobbyState.hostPing;
      this.updateLobbyUI();
      this.updatePingHUD();
      return;
    }

    if (msg.type === 'start' && this.role === 'guest') {
      this.arena = msg.arena || this.arena;
      this.lobbyState.hostName = msg.hostName || this.lobbyState.hostName;
      this.lobbyState.guestName = msg.guestName || this.playerName;
      this.startOnlineMatch();
      return;
    }

    // Mensagens em tempo real da partida vão para FutmesaGame
    this.game.onNetworkMessage(msg);
  }

  sendLobbySync() {
    this.send({
      type: 'lobby',
      arena: this.arena,
      state: this.lobbyState
    });
    this.updateLobbyUI();
  }

  toggleReady() {
    if (this.role === 'host') {
      this.lobbyState.hostReady = !this.lobbyState.hostReady;
      this.sendLobbySync();
      this.updateLobbyUI();
    } else if (this.role === 'guest') {
      this.lobbyState.guestReady = !this.lobbyState.guestReady;
      this.send({ type: 'ready', ready: this.lobbyState.guestReady });
      this.updateLobbyUI();
    }
  }

  hostStartMatch() {
    if (this.role !== 'host' || !this.lobbyState.guestConnected) return;
    this.publishPublicRoom(false);
    clearInterval(this.heartbeatTimer);
    this.send({
      type: 'start',
      arena: this.arena,
      hostName: this.lobbyState.hostName,
      guestName: this.lobbyState.guestName
    });
    this.startOnlineMatch();
  }

  startOnlineMatch() {
    this.inLobby = false;
    this.inMatch = true;
    const mpOverlay = document.getElementById('multiplayer-overlay');
    const lobbyOverlay = document.getElementById('lobby-overlay');
    if (mpOverlay) mpOverlay.style.display = 'none';
    if (lobbyOverlay) lobbyOverlay.style.display = 'none';
    this.game.beginOnlineMatch({
      role: this.role,
      arena: this.arena,
      hostName: this.lobbyState.hostName,
      guestName: this.lobbyState.guestName || 'Desafiante'
    });
    this.updatePingHUD();
  }

  openLobbyUI() {
    const mpOverlay = document.getElementById('multiplayer-overlay');
    const lobbyOverlay = document.getElementById('lobby-overlay');
    if (mpOverlay) mpOverlay.style.display = 'none';
    if (lobbyOverlay) lobbyOverlay.style.display = 'flex';
    const codeEl = document.getElementById('lobby-room-code');
    if (codeEl) codeEl.innerText = this.roomCode || '------';
    this.updateLobbyUI();
  }

  updateLobbyUI() {
    const hostNameEl = document.getElementById('lobby-host-name');
    const guestNameEl = document.getElementById('lobby-guest-name');
    const hostStatusEl = document.getElementById('lobby-host-status');
    const guestStatusEl = document.getElementById('lobby-guest-status');
    const hostCard = document.getElementById('lobby-card-host');
    const guestCard = document.getElementById('lobby-card-guest');
    const hostPingEl = document.getElementById('lobby-host-ping');
    const guestPingEl = document.getElementById('lobby-guest-ping');
    const readyBtn = document.getElementById('btn-lobby-ready');
    const startBtn = document.getElementById('btn-lobby-start');

    if (hostNameEl) hostNameEl.innerText = this.lobbyState.hostName || 'Anfitrião';
    if (guestNameEl) guestNameEl.innerText = this.lobbyState.guestConnected ? (this.lobbyState.guestName || 'Desafiante') : 'Aguardando...';

    if (hostStatusEl) {
      hostStatusEl.innerText = this.lobbyState.hostReady ? 'Pronto!' : 'Aguardando';
      hostStatusEl.className = 'lobby-status-pill' + (this.lobbyState.hostReady ? ' ready' : '');
    }
    if (guestStatusEl) {
      guestStatusEl.innerText = !this.lobbyState.guestConnected
        ? 'Desconectado'
        : (this.lobbyState.guestReady ? 'Pronto!' : 'Aguardando');
      guestStatusEl.className = 'lobby-status-pill' + (this.lobbyState.guestReady ? ' ready' : '');
    }

    if (hostCard) hostCard.classList.toggle('ready', !!this.lobbyState.hostReady);
    if (guestCard) guestCard.classList.toggle('ready', !!(this.lobbyState.guestConnected && this.lobbyState.guestReady));

    if (hostPingEl) hostPingEl.innerText = `Ping: ${this.lobbyState.hostPing || 0}ms`;
    if (guestPingEl) guestPingEl.innerText = `Ping: ${this.lobbyState.guestConnected ? (this.lobbyState.guestPing || '--') : '--'}ms`;

    const myReady = (this.role === 'host') ? this.lobbyState.hostReady : this.lobbyState.guestReady;
    if (readyBtn) readyBtn.innerText = myReady ? '⏳ Cancelar Pronto' : '✅ Estou Pronto';

    if (startBtn) {
      if (this.role === 'host') {
        startBtn.style.display = 'inline-block';
        startBtn.disabled = !(this.lobbyState.guestConnected && this.lobbyState.hostReady && this.lobbyState.guestReady);
      } else {
        startBtn.style.display = 'none';
      }
    }
  }

  updatePingHUD() {
    const pingHud = document.getElementById('ping-hud');
    if (!pingHud) return;
    if (!this.inMatch) {
      pingHud.style.display = 'none';
      return;
    }
    pingHud.style.display = 'inline-block';
    const hPing = this.role === 'host' ? this.myPing : this.lobbyState.hostPing;
    const gPing = this.role === 'guest' ? this.myPing : this.lobbyState.guestPing;
    pingHud.innerText = `PING: ${hPing || '--'}ms | ${gPing || '--'}ms`;
  }

  leaveRoom() {
    this.publishPublicRoom(false);
    this.cleanupPeer();
    this.inLobby = false;
    this.inMatch = false;
    this.role = null;
    this.showNetToast('', false);
    this.updatePingHUD();
  }

  cleanupPeer() {
    clearInterval(this.heartbeatTimer);
    clearTimeout(this.reconnectTimer);
    this.stopPingLoop();
    if (this.conn) {
      try { this.conn.close(); } catch (e) {}
      this.conn = null;
    }
    if (this.peer) {
      try { this.peer.destroy(); } catch (e) {}
      this.peer = null;
    }
  }
}

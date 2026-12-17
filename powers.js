// --- MÓDULO DE PODERES ESPECIAIS POR ARENA ---
// Estrutura modular para facilitar adição de novas habilidades e ajustes de balanceamento.

const POWERS_CONFIG = {
  maxUsesPerMatch: 3,
  keybind: 'KeyC',
  keyLabel: 'C',
  powers: {
    teleport: {
      id: 'teleport',
      name: 'Teletransporte',
      icon: '🌀',
      arenaId: 'street',
      arenaName: 'Desafio das Ruas',
      minTrophies: 300,
      type: 'instant',
      description: 'Teletransporta seu jogador instantaneamente até a posição da bola para alcançar qualquer jogada.',
      pcHint: 'Pressione [C] durante a partida',
      mobileHint: 'Toque no botão 🌀 ao lado do Saque'
    },
    rocket: {
      id: 'rocket',
      name: 'Chute Foguete',
      icon: '🔥⚽',
      arenaId: 'gym',
      arenaName: 'Ginásio Olímpico',
      minTrophies: 450,
      type: 'armed_kick',
      flightTime: 0.34,
      description: 'Carrega seu próximo chute com velocidade extraordinária e rastro de fogo, quase impossível de defender.',
      pcHint: 'Pressione [C] e depois chute ou ajeite a bola',
      mobileHint: 'Toque em 🔥⚽ e depois chute a bola'
    },
    stratospheric: {
      id: 'stratospheric',
      name: 'Chute Estratosférico',
      icon: '⬆️⚽',
      arenaId: 'airplane',
      arenaName: 'Desafio nas Alturas',
      minTrophies: 500,
      type: 'armed_kick',
      flightTime: 2.05,
      description: 'Lança a bola a uma altura extraordinária no fundo da quadra adversária com rastro de vento.',
      pcHint: 'Pressione [C] e depois chute ou ajeite a bola',
      mobileHint: 'Toque em ⬆️⚽ e depois chute a bola'
    }
  },
  arenaPowerMap: {
    backyard: null,
    beach: null,
    street: 'teleport',
    gym: 'rocket',
    airplane: 'stratospheric',
    legends: null // Preparado para receber habilidade futura
  }
};

class PowerSystem {
  static getPowerById(powerId) {
    if (!powerId) return null;
    return POWERS_CONFIG.powers[powerId] || null;
  }

  static getPowerForArena(arenaId) {
    const powerId = POWERS_CONFIG.arenaPowerMap[arenaId] || null;
    return PowerSystem.getPowerById(powerId);
  }

  static getAllPowers() {
    return Object.values(POWERS_CONFIG.powers);
  }

  static getUnlockedPowers(career) {
    if (!career || !Array.isArray(career.unlockedArenas)) return [];
    return PowerSystem.getAllPowers().filter((p) => career.unlockedArenas.includes(p.arenaId));
  }

  static isPowerUnlocked(career, powerId) {
    const p = PowerSystem.getPowerById(powerId);
    if (!p || !career || !Array.isArray(career.unlockedArenas)) return false;
    return career.unlockedArenas.includes(p.arenaId);
  }
}

window.POWERS_CONFIG = POWERS_CONFIG;
window.PowerSystem = PowerSystem;

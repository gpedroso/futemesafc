// --- MÓDULO DE CARREIRA, TROFÉUS, ARENAS E DIFICULDADE PROGRESSIVA ---
// Estrutura centralizada para facilitar balanceamento e futuras expansões (novas arenas, recompensas, etc.)

const CAREER_CONFIG = {
  trophyRules: {
    win: 30,
    loss: 20,
    streakTarget: 2,
    streakBonus: 20
  },
  trainingDifficulties: {
    amador: {
      key: 'amador',
      label: 'AMADOR',
      badgeClass: 'difficulty-badge',
      cpuSpeed: 2.9,
      errorChance: 0.28,
      spread: 0.5,
      flightMin: 0.95,
      flightVar: 0.15,
      serveFlight: 1.08,
      reactionFactor: 0.85,
      interceptAggression: 0.82
    },
    avancado: {
      key: 'avancado',
      label: 'AVANÇADO',
      badgeClass: 'difficulty-badge advanced',
      cpuSpeed: 4.4,
      errorChance: 0.08,
      spread: 0.8,
      flightMin: 0.72,
      flightVar: 0.1,
      serveFlight: 0.86,
      reactionFactor: 0.94,
      interceptAggression: 1.0
    }
  },
  arenas: [
    {
      index: 1,
      id: 'backyard',
      name: 'Quintal dos Craques',
      shortName: 'Quintal',
      icon: '🏡',
      minTrophies: 0,
      maxTrophies: 149,
      difficultyKey: 'iniciante',
      difficultyLabel: 'Iniciante',
      accentColor: '#22c55e',
      bgGradient: 'linear-gradient(135deg, #14532d 0%, #22c55e 100%)',
      description: 'O começo da sua jornada no gramado do quintal, entre cerca viva e varanda.',
      aiParams: {
        cpuSpeed: 2.55,
        errorChance: 0.34,
        spread: 0.44,
        flightMin: 1.02,
        flightVar: 0.16,
        serveFlight: 1.12,
        reactionFactor: 0.72,
        interceptAggression: 0.65
      }
    },
    {
      index: 2,
      id: 'beach',
      name: 'Praia',
      shortName: 'Praia',
      icon: '🏖️',
      minTrophies: 150,
      maxTrophies: 299,
      difficultyKey: 'facil',
      difficultyLabel: 'Fácil',
      accentColor: '#f59e0b',
      bgGradient: 'linear-gradient(135deg, #0369a1 0%, #f59e0b 100%)',
      description: 'Areia dourada, brisa do mar e partidas ensolaradas em Copacabana.',
      aiParams: {
        cpuSpeed: 3.0,
        errorChance: 0.25,
        spread: 0.54,
        flightMin: 0.94,
        flightVar: 0.14,
        serveFlight: 1.04,
        reactionFactor: 0.8,
        interceptAggression: 0.75
      }
    },
    {
      index: 3,
      id: 'street',
      name: 'Desafio das Ruas',
      shortName: 'Ruas',
      icon: '🏙️',
      minTrophies: 300,
      maxTrophies: 449,
      difficultyKey: 'intermediaria',
      difficultyLabel: 'Intermediária',
      accentColor: '#a855f7',
      bgGradient: 'linear-gradient(135deg, #3b0764 0%, #a855f7 100%)',
      description: 'Torneio urbano no asfalto cercado por alambrado, grafites e torcida de rua.',
      aiParams: {
        cpuSpeed: 3.5,
        errorChance: 0.17,
        spread: 0.65,
        flightMin: 0.86,
        flightVar: 0.12,
        serveFlight: 0.96,
        reactionFactor: 0.86,
        interceptAggression: 0.85
      }
    },
    {
      index: 4,
      id: 'gym',
      name: 'Ginásio Olímpico',
      shortName: 'Ginásio',
      icon: '🏟️',
      minTrophies: 450,
      maxTrophies: 499,
      difficultyKey: 'avancada',
      difficultyLabel: 'Avançada',
      accentColor: '#38bdf8',
      bgGradient: 'linear-gradient(135deg, #0c4a6e 0%, #38bdf8 100%)',
      description: 'Quadra oficial coberta com refletores profissionais e arquibancada 360°.',
      aiParams: {
        cpuSpeed: 4.05,
        errorChance: 0.1,
        spread: 0.76,
        flightMin: 0.78,
        flightVar: 0.1,
        serveFlight: 0.88,
        reactionFactor: 0.91,
        interceptAggression: 0.94
      }
    },
    {
      index: 5,
      id: 'airplane',
      name: 'Desafio nas Alturas',
      shortName: 'Alturas',
      icon: '✈️',
      minTrophies: 500,
      maxTrophies: 699,
      difficultyKey: 'especialista',
      difficultyLabel: 'Especialista',
      accentColor: '#ef4444',
      bgGradient: 'linear-gradient(135deg, #7f1d1d 0%, #f97316 100%)',
      description: 'Duelo nas alturas sobre a fuselagem de um jato acima das nuvens ao pôr do sol.',
      aiParams: {
        cpuSpeed: 4.5,
        errorChance: 0.055,
        spread: 0.85,
        flightMin: 0.72,
        flightVar: 0.09,
        serveFlight: 0.82,
        reactionFactor: 0.95,
        interceptAggression: 1.0
      }
    },
    {
      index: 6,
      id: 'legends',
      name: 'Arena das Lendas',
      shortName: 'Lendas',
      icon: '🏆',
      minTrophies: 700,
      maxTrophies: null,
      difficultyKey: 'lendaria',
      difficultyLabel: 'Lendária',
      accentColor: '#fbbf24',
      bgGradient: 'linear-gradient(135deg, #451a03 0%, #fbbf24 100%)',
      description: 'A conquista máxima do futmesa mundial: mármore, tapete de gala e chuva de ouro!',
      aiParams: {
        cpuSpeed: 4.9,
        errorChance: 0.02,
        spread: 0.92,
        flightMin: 0.67,
        flightVar: 0.07,
        serveFlight: 0.76,
        reactionFactor: 0.99,
        interceptAggression: 1.08
      }
    }
  ]
};

class CareerSystem {
  static getArenas() {
    return CAREER_CONFIG.arenas;
  }

  static getArenaById(arenaId) {
    return CAREER_CONFIG.arenas.find((a) => a.id === arenaId) || CAREER_CONFIG.arenas[0];
  }

  static getArenaForTrophies(trophies) {
    const safeTrophies = Math.max(0, Math.floor(Number(trophies) || 0));
    let matched = CAREER_CONFIG.arenas[0];
    for (const arena of CAREER_CONFIG.arenas) {
      if (safeTrophies >= arena.minTrophies) {
        matched = arena;
      }
    }
    return matched;
  }

  static getNextArena(currentArena) {
    const idx = CAREER_CONFIG.arenas.findIndex((a) => a.id === currentArena.id);
    if (idx < 0 || idx >= CAREER_CONFIG.arenas.length - 1) return null;
    return CAREER_CONFIG.arenas[idx + 1];
  }

  static getArenaProgress(trophies) {
    const safeTrophies = Math.max(0, Math.floor(Number(trophies) || 0));
    const current = CareerSystem.getArenaForTrophies(safeTrophies);
    const next = CareerSystem.getNextArena(current);
    if (!next) {
      return {
        current,
        next: null,
        trophies: safeTrophies,
        span: 0,
        inSpan: 0,
        remaining: 0,
        percent: 100,
        isMaxArena: true
      };
    }
    const span = Math.max(1, next.minTrophies - current.minTrophies);
    const inSpan = Math.max(0, Math.min(span, safeTrophies - current.minTrophies));
    const remaining = Math.max(0, next.minTrophies - safeTrophies);
    const percent = Math.max(0, Math.min(100, (inSpan / span) * 100));
    return {
      current,
      next,
      trophies: safeTrophies,
      span,
      inSpan,
      remaining,
      percent,
      isMaxArena: false
    };
  }

  static createDefaultCareer(hasLegacyProgress = false) {
    return {
      trophies: 0,
      currentArena: 'backyard',
      unlockedArenas: ['backyard'],
      playedArenas: ['backyard'],
      trainingCompleted: Boolean(hasLegacyProgress),
      winStreak: 0,
      selectedPower: null,
      settledMatchIds: [],
      stats: {
        matchesPlayed: 0,
        wins: 0,
        losses: 0
      }
    };
  }

  static normalizeCareer(rawCareer, hasLegacyProgress = false) {
    const base = CareerSystem.createDefaultCareer(hasLegacyProgress);
    if (!rawCareer || typeof rawCareer !== 'object') return base;

    const trophies = Math.max(0, Math.floor(Number(rawCareer.trophies) || 0));
    const arenaObj = CareerSystem.getArenaForTrophies(trophies);

    const unlockedSet = new Set(['backyard']);
    if (Array.isArray(rawCareer.unlockedArenas)) {
      rawCareer.unlockedArenas.forEach((id) => {
        if (CAREER_CONFIG.arenas.some((a) => a.id === id)) unlockedSet.add(id);
      });
    }
    for (const a of CAREER_CONFIG.arenas) {
      if (trophies >= a.minTrophies) unlockedSet.add(a.id);
    }

    const playedSet = new Set(['backyard']);
    if (Array.isArray(rawCareer.playedArenas)) {
      rawCareer.playedArenas.forEach((id) => {
        if (CAREER_CONFIG.arenas.some((a) => a.id === id)) playedSet.add(id);
      });
    }

    const stats = rawCareer.stats && typeof rawCareer.stats === 'object'
      ? {
          matchesPlayed: Math.max(0, Math.floor(Number(rawCareer.stats.matchesPlayed) || 0)),
          wins: Math.max(0, Math.floor(Number(rawCareer.stats.wins) || 0)),
          losses: Math.max(0, Math.floor(Number(rawCareer.stats.losses) || 0))
        }
      : base.stats;

    return {
      trophies,
      currentArena: arenaObj.id,
      unlockedArenas: CAREER_CONFIG.arenas.filter((a) => unlockedSet.has(a.id)).map((a) => a.id),
      playedArenas: CAREER_CONFIG.arenas.filter((a) => playedSet.has(a.id)).map((a) => a.id),
      trainingCompleted: typeof rawCareer.trainingCompleted === 'boolean'
        ? rawCareer.trainingCompleted
        : Boolean(hasLegacyProgress),
      winStreak: Math.max(0, Math.floor(Number(rawCareer.winStreak) || 0)),
      selectedPower: typeof rawCareer.selectedPower === 'string' ? rawCareer.selectedPower : null,
      settledMatchIds: Array.isArray(rawCareer.settledMatchIds)
        ? rawCareer.settledMatchIds.slice(-30)
        : [],
      stats
    };
  }

  static getProtectionFloor(career) {
    let floor = 0;
    const unlocked = Array.isArray(career?.unlockedArenas) ? career.unlockedArenas : ['backyard'];
    for (const arena of CAREER_CONFIG.arenas) {
      if (unlocked.includes(arena.id) && arena.minTrophies > floor) {
        floor = arena.minTrophies;
      }
    }
    const trophiesFloor = CareerSystem.getArenaForTrophies(career?.trophies || 0).minTrophies;
    return Math.max(floor, trophiesFloor);
  }

  static applyMatchOutcome(career, won, matchId) {
    if (!career) return null;
    if (matchId && Array.isArray(career.settledMatchIds) && career.settledMatchIds.includes(matchId)) {
      return null; // Previne concessão duplicada de troféus para a mesma partida
    }

    const rules = CAREER_CONFIG.trophyRules;
    const previousTrophies = Math.max(0, Math.floor(Number(career.trophies) || 0));
    const previousArena = CareerSystem.getArenaForTrophies(previousTrophies);
    const protectionFloor = CareerSystem.getProtectionFloor(career);

    let delta = 0;
    let bonusAwarded = 0;
    let protectedSaved = 0;
    let streakTriggered = false;

    if (won) {
      career.stats.wins += 1;
      career.winStreak = (career.winStreak || 0) + 1;
      delta = rules.win;
      if (career.winStreak >= rules.streakTarget) {
        bonusAwarded = rules.streakBonus;
        delta += bonusAwarded;
        career.winStreak = 0; // Reinicia contagem após conceder o bônus
        streakTriggered = true;
      }
    } else {
      career.stats.losses += 1;
      career.winStreak = 0; // Reinicia sequência ao sofrer derrota
      const rawNext = previousTrophies - rules.loss;
      const clampedNext = Math.max(0, protectionFloor, rawNext);
      delta = clampedNext - previousTrophies; // Valor negativo ou 0
      protectedSaved = Math.max(0, clampedNext - Math.max(0, rawNext));
    }

    career.stats.matchesPlayed += 1;
    const newTrophies = Math.max(0, previousTrophies + delta);
    career.trophies = newTrophies;

    const newArena = CareerSystem.getArenaForTrophies(newTrophies);
    career.currentArena = newArena.id;

    // Desbloqueia automaticamente todas as arenas até os troféus atuais
    for (const arena of CAREER_CONFIG.arenas) {
      if (newTrophies >= arena.minTrophies && !career.unlockedArenas.includes(arena.id)) {
        career.unlockedArenas.push(arena.id);
      }
    }

    const arenaUnlocked = newArena.index > previousArena.index;
    if (arenaUnlocked && !career.playedArenas.includes(newArena.id)) {
      // Será marcada como disputada ao iniciar partida nela; mas já fica desbloqueada para Carreira e Online
    }

    if (matchId) {
      career.settledMatchIds = Array.isArray(career.settledMatchIds) ? career.settledMatchIds : [];
      career.settledMatchIds.push(matchId);
      if (career.settledMatchIds.length > 30) {
        career.settledMatchIds = career.settledMatchIds.slice(-30);
      }
    }

    return {
      won,
      previousTrophies,
      newTrophies,
      delta,
      bonusAwarded,
      streakTriggered,
      protectedSaved,
      protectionFloor,
      isProtected: !won && protectedSaved > 0,
      previousArena,
      newArena,
      arenaUnlocked,
      reachedLegends: arenaUnlocked && newArena.id === 'legends',
      winStreakAfter: career.winStreak,
      progress: CareerSystem.getArenaProgress(newTrophies)
    };
  }

  static getAiParamsForDifficulty(difficultyKey) {
    if (CAREER_CONFIG.trainingDifficulties[difficultyKey]) {
      return CAREER_CONFIG.trainingDifficulties[difficultyKey];
    }
    const arenaMatch = CAREER_CONFIG.arenas.find((a) => a.difficultyKey === difficultyKey);
    if (arenaMatch) {
      return {
        key: arenaMatch.difficultyKey,
        label: arenaMatch.difficultyLabel.toUpperCase(),
        badgeClass: `difficulty-badge career-tier-${arenaMatch.index}`,
        ...arenaMatch.aiParams
      };
    }
    return CAREER_CONFIG.trainingDifficulties.amador;
  }
}

window.CAREER_CONFIG = CAREER_CONFIG;
window.CareerSystem = CareerSystem;

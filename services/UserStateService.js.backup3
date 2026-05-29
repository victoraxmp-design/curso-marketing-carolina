// ============================================
// SERVICIO DE ESTADO DE USUARIO
// Maneja el progreso, XP, rachas, insignias, etc.
// ============================================

class UserStateService {
  constructor() {
    if (UserStateService.instance) {
      return UserStateService.instance;
    }
    UserStateService.instance = this;
    
    // Estado inicial
    this.state = {
      xp: 0,
      level: 1,
      streak: 0,
      lastActivity: null,
      completedLessons: new Set(),
      completedLevels: new Set(),
      badges: new Set(),
      skillsProgress: new Map()
    };
    
    // Sistema simple de eventos (para decoupling)
    this.listeners = {};
    
    // Cargar estado guardado si existe
    this.loadState();
    
    return this;
  }
  
  static getInstance() {
    if (!UserStateService.instance) {
      UserStateService.instance = new UserStateService();
    }
    return UserStateService.instance;
  }
  
  // Cargar estado desde localStorage
  loadState() {
    try {
      const saved = localStorage.getItem('cmc_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Convertir Sets desde arrays
        this.state.xp = parsed.xp || 0;
        this.state.level = parsed.level || 1;
        this.state.streak = parsed.streak || 0;
        this.state.lastActivity = parsed.lastActivity || null;
        this.state.completedLessons = new Set(parsed.completedLessons || []);
        this.state.completedLevels = new Set(parsed.completedLevels || []);
        this.state.badges = new Set(parsed.badges || []);
        
        // Reconstruir skillsProgress Map
        if (parsed.skillsProgress) {
          this.state.skillsProgress = new Map(Object.entries(parsed.skillsProgress));
        }
      }
    } catch (e) {
      console.error('Error loading state:', e);
      // Continuar con estado por defecto
    }
  }
  
  // Guardar estado en localStorage
  saveState() {
    try {
      const stateToSave = {
        ...this.state,
        completedLessons: Array.from(this.state.completedLessons),
        completedLevels: Array.from(this.state.completedLevels),
        badges: Array.from(this.state.badges),
        skillsProgress: Object.fromEntries(this.state.skillsProgress)
      };
      localStorage.setItem('cmc_state', JSON.stringify(stateToSave));
    } catch (e) {
      console.error('Error saving state:', e);
    }
  }
  
  // Actualizar racha basada en última actividad
  updateStreak() {
    const today = new Date().toDateString();
    const last = this.state.lastActivity ? new Date(this.state.lastActivity).toDateString() : null;
    
    if (last === today) {
      // Ya se actualizó hoy, no hacer nada
      return;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();
    
    if (last === yesterdayStr) {
      // Continuó la racha
      this.state.streak += 1;
    } else if (last !== today) {
      // Racha rota
      this.state.streak = 1;
    }
    // Si es el mismo día, streak no cambia
    
    this.state.lastActivity = new Date().toISOString();
    this.saveState();
  }
  
  // Añadir XP
  addXP(amount, source = 'unknown') {
    const oldLevel = this.state.level;
    this.state.xp += amount;
    
    // Calcular nuevo nivel basado en XP total
    // Cada nivel requiere 1000 XP (ejemplo, ajustar según necesidad)
    this.state.level = Math.floor(this.state.xp / 1000) + 1;
    
    // Si subió de nivel, notificar
    if (this.state.level > oldLevel) {
      this.dispatchEvent('levelUp', { 
        oldLevel: oldLevel, 
        newLevel: this.state.level 
      });
    }
    
    this.saveState();
    return this.state.xp;
  }
  
  // Marcar lección como completada
  completeLesson(lessonId) {
    this.state.completedLessons.add(lessonId);
    
    // Añadir XP por completar lección
    const config = window.Config ? window.Config.getInstance() : null;
    const xpAmount = config ? config.xpPerLesson : 50;
    this.addXP(xpAmount, `lesson:${lessonId}`);
    
    this.saveState();
    
    // Verificar si completó todo un nivel
    this.checkLevelCompletion();
    
    return true;
  }
  
  // Verificar si se completó un nivel
  checkLevelCompletion() {
    // Esta lógica sería más compleja en una implementación real
    // Por ahora, simplificado: cada 5 lecciones = un nivel
    const completedCount = this.state.completedLessons.size;
    const levelFromLessons = Math.floor(completedCount / 5) + 1;
    
    if (levelFromLessons > this.state.level) {
      // Actualizar nivel basado en lecciones completadas
      const oldLevel = this.state.level;
      this.state.level = levelFromLessons;
      this.dispatchEvent('levelUp', { 
        oldLevel: oldLevel, 
        newLevel: this.state.level 
      });
      this.saveState();
    }
  }
  
  // Añadir insignia
  addBadge(badgeId) {
    this.state.badges.add(badgeId);
    this.saveState();
    this.dispatchEvent('badgeEarned', { badgeId });
    return true;
  }
  
  // Actualizar progreso de skill
  updateSkillProgress(skillId, progress) {
    // progress entre 0 y 100
    this.state.skillsProgress.set(skillId, Math.min(100, Math.max(0, progress)));
    this.saveState();
    this.dispatchEvent('skillProgressUpdated', { skillId, progress });
  }
  
  // Obtener estado actual
  getState() {
    return {
      ...this.state,
      completedLessons: Array.from(this.state.completedLessons),
      completedLevels: Array.from(this.state.completedLevels),
      badges: Array.from(this.state.badges),
      skillsProgress: Object.fromEntries(this.state.skillsProgress)
    };
  }
  
  // Sistema simple de eventos (para decoupling)
  addEventListener(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }
  
  removeEventListener(event, callback) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }
  }
  
  dispatchEvent(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => {
        try {
          callback(data);
        } catch (e) {
          console.error(`Error in event listener for ${event}:`, e);
        }
      });
    }
  }
}

// Exportar para uso global
window.UserStateService = UserStateService;

// ============================================
// SERVICIO DEL CURSO
// Maneja los datos del curso: niveles, lecciones, badges, skills
// ============================================

class CourseService {
  constructor() {
    if (CourseService.instance) {
      return CourseService.instance;
    }
    CourseService.instance = this;
    
    // Cargar datos desde archivos JSON (en una app real se haría vía fetch)
    // Por ahora, simularemos cargando desde objetos globales o datos embebidos
    this.levels = [];
    this.badges = [];
    this.skills = [];
    this.courseData = {};
    
    // Inicializar con datos por defecto (en producción se cargarían async)
    this.initializeDefaultData();
    
    return this;
  }
  
  static getInstance() {
    if (!CourseService.instance) {
      CourseService.instance = new CourseService();
    }
    return CourseService.instance;
  }
  
  // Inicializar con datos por defecto (temporal hasta que tengamos carga async)
  initializeDefaultData() {
    // Estos datos deberían venir de los archivos JSON que creamos
    // Por ahora los definimos aquí para que el servicio funcione
    // En una versión mejorada, usaríamos fetch() para cargar los JSON
    
    // Datos de configuración
    const config = window.Config ? window.Config.getInstance() : null;
    this.config = config ? config : {
      courseName: 'Curso Marketing Carolina',
      version: '1.0.0',
      totalLessons: 23,
      totalLevels: 5,
      xpPerLesson: 50,
      xpPerExercise: 100,
      xpPerQuiz: 50,
      xpPerQuizPerfect: 25,
      xpPerMilestone: 250,
      xpStreak7: 100,
      xpStreak30: 500,
      quizPassRate: 80,
      currency: 'COP',
      adBudgetDaily: 20000,
      adBudgetMinDays: 14
    };
    
    // En una implementación real, cargaríamos desde data/badges.json etc.
    // Por ahora usamos datos de ejemplo estructurados
    this.badges = [
      { id: 'first_post', name: 'Primer Impulso', icon: '🚀', desc: 'Publicar primer contenido con IA', rarity: 'common' },
      { id: 'buyer_persona', name: 'Cliente Ideal', icon: '🎯', desc: 'Documentar buyer persona validado', rarity: 'common' },
      { id: 'visual_creator', name: 'Creador Visual', icon: '🎨', desc: 'Crear 5 piezas en Canva AI', rarity: 'common' },
      { id: 'reel_master', name: 'Reel Master', icon: '🎬', desc: 'Publicar primer video con CapCut', rarity: 'common' },
      { id: 'data_driven', name: 'Data Driven', icon: '📊', desc: 'Conectar GA4 + Looker Studio', rarity: 'rare' },
      { id: 'smart_investor', name: 'Inversor Inteligente', icon: '💰', desc: 'Lanzar primera campaña Meta Ads', rarity: 'rare' },
      { id: 'scientist', name: 'Científico', icon: '🧪', desc: 'Completar A/B test con 3 variantes', rarity: 'rare' },
      { id: 'automator', name: 'Automatizador', icon: '📧', desc: 'Activar 3 flujos de email', rarity: 'rare' },
      { id: 'indexed', name: 'Indexado', icon: '🔍', desc: 'Corregir errores en Search Console', rarity: 'rare' },
      { id: 'command_center', name: 'Command Center', icon: '🎛️', desc: 'Dashboard de 4 pilares funcionando', rarity: 'epic' },
      { id: 'neural_strategist', name: 'Estratega Neural', icon: '🧠', desc: 'Completar plan de 90 días con CRM', rarity: 'epic' },
      { id: 'pareto_master', name: 'Pareto Master', icon: '⚡', desc: 'Certificación final del curso', rarity: 'legendary' }
    ];
    
    this.skills = [
      { id: 'prompting', name: 'Prompt Engineering', icon: '💬' },
      { id: 'design', name: 'Diseño Visual IA', icon: '🎨' },
      { id: 'video', name: 'Edición de Video', icon: '🎬' },
      { id: 'analytics', name: 'Analítica Web', icon: '📈' },
      { id: 'ads', name: 'Meta Ads', icon: '💰' },
      { id: 'email', name: 'Email Marketing', icon: '📧' },
      { id: 'seo', name: 'SEO Técnico', icon: '🔍' },
      { id: 'dashboards', name: 'Dashboards', icon: '🎛️' },
      { id: 'crm', name: 'CRM + IA', icon: '🤖' },
      { id: 'strategy', name: 'Estrategia 90D', icon: '📋' }
    ];
    
    // Los niveles y lecciones vendrían de courseData.json
    // Por ahora estructuramos basado en lo que vimos en el archivo original
    this.levels = [
      {
        id: 1,
        name: 'Explorador',
        subtitle: 'Fundamentos y Ecosistema',
        icon: '🔍',
        description: 'Mapea tu ecosistema IA, define tu cliente ideal y establece los 4 pilares.',
        lessons: [
          {
            id: '1.1',
            title: 'El Principio Pareto y tu Ecosistema IA',
            duration: '20 min',
            difficulty: 'Principiante',
            tools: ['ChatGPT', 'Notion', 'Google Sheets'],
            objective: 'Mapear las herramientas IA y entender su rol en el sistema sin acumular apps innecesarias.',
            content: '' // El contenido sería muy largo, lo cargaríamos bajo demanda
          }
          // Más lecciones...
        ]
      }
      // Más niveles...
    ];
    
    // En producción, esto se cargaría async:
    // this.loadCourseData();
  }
  
  // Método para cargar datos asincrónicamente (para implementar después)
  async loadCourseData() {
    try {
      // En una implementación real:
      // const [badgesResp, skillsResp, courseDataResp, configResp] = await Promise.all([
      //   fetch('data/badges.json').then(r => r.json()),
      //   fetch('data/skills.json').then(r => r.json()),
      //   fetch('data/courseData.json').then(r => r.json()),
      //   fetch('config/config.json').then(r => r.json())
      // ]);
      // this.badges = badgesResp;
      // this.skills = skillsResp;
      // this.courseData = courseDataResp;
      // Object.assign(this.config, configResp);
    } catch (error) {
      console.error('Error loading course data:', error);
      // Fallback a datos por defecto
      this.initializeDefaultData();
    }
  }
  
  // Obtener todas las lecciones de todos los niveles
  getAllLessons() {
    const allLessons = [];
    this.levels.forEach(level => {
      level.lessons.forEach(lesson => {
        allLessons.push({
          ...lesson,
          levelId: level.id,
          levelName: level.name
        });
      });
    });
    return allLessons;
  }
  
  // Obtener lección por ID
  getLessonById(lessonId) {
    for (const level of this.levels) {
      const lesson = level.lessons.find(l => l.id === lessonId);
      if (lesson) {
        return {
          ...lesson,
          levelId: level.id,
          levelName: level.name
        };
      }
    }
    return null;
  }
  
  // Obtener nivel por ID
  getLevelById(levelId) {
    return this.levels.find(level => level.id === levelId) || null;
  }
  
  // Obtener insignia por ID
  getBadgeById(badgeId) {
    return this.badges.find(badge => badge.id === badgeId) || null;
  }
  
  // Obtener skill por ID
  getSkillById(skillId) {
    return this.skills.find(skill => skill.id === skillId) || null;
  }
  
  // Calcular progreso de un nivel
  getLevelProgress(levelId, completedLessonsSet) {
    const level = this.getLevelById(levelId);
    if (!level) return 0;
    
    const totalLessons = level.lessons.length;
    if (totalLessons === 0) return 0;
    
    const completedLessons = level.lessons.filter(lesson => 
      completedLessonsSet.has(lesson.id)
    ).length;
    
    return Math.round((completedLessons / totalLessons) * 100);
  }
  
  // Verificar si un nivel está completado
  isLevelCompleted(levelId, completedLessonsSet) {
    return this.getLevelProgress(levelId, completedLessonsSet) === 100;
  }
  
  // Obtener el próximo nivel desbloqueado
  getNextLockedLevel(completedLevelsSet) {
    for (const level of this.levels) {
      if (!completedLevelsSet.has(level.id)) {
        return level;
      }
    }
    return null; // Todos los niveles completados
  }
}

// Exportar para uso global
window.CourseService = CourseService;

  // Get course data in the original format for backward compatibility
  getCourseData() {
    return { levels: this.levels };
  }

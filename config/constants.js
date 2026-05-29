// ============================================
// CONFIGURACIÓN Y CONSTANTES
// ============================================

class Config {
  constructor() {
    if (Config.instance) {
      return Config.instance;
    }
    Config.instance = this;
    
    this.courseName = 'Curso Marketing Carolina';
    this.version = '1.0.0';
    this.totalLessons = 23;
    this.totalLevels = 5;
    this.xpPerLesson = 50;
    this.xpPerExercise = 100;
    this.xpPerQuiz = 50;
    this.xpPerQuizPerfect = 25;
    this.xpPerMilestone = 250;
    this.xpStreak7 = 100;
    this.xpStreak30 = 500;
    this.quizPassRate = 80;
    this.currency = 'COP';
    this.adBudgetDaily = 20000;
    this.adBudgetMinDays = 14;
    
    return this;
  }
  
  static getInstance() {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }
}

// Export for use in other modules
window.Config = Config;

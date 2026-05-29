// ============================================
// CONFIGURACIÓN DEL CURSO
// ============================================

const courseConfig = {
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

// Export for use in other modules
window.courseConfig = courseConfig;

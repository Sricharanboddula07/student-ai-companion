export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  difficulty: string;
};

export type Quiz = {
  quizQuestions: QuizQuestion[];
};

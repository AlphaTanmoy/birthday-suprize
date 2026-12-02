export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  successMessage: string;
  wrongMessage: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Who's the birthday star today?",
    options: ["You! ❤️", "Me!", "Someone else"],
    correctAnswer: 0,
    successMessage: "Of course! Today is all about YOU! 🥳",
    wrongMessage: "Wait... whose birthday are we celebrating? 😂",
  },
  {
    id: 2,
    question: "What do you deserve today?",
    options: ["Lots of happiness", "All the love", "Everything wonderful"],
    correctAnswer: 2,
    successMessage: "Exactly! You deserve all the happiness! 💖",
    wrongMessage: "Nope! You deserve EVERYTHING wonderful! 🥰",
  },
  {
    id: 3,
    question: "How special are you?",
    options: ["A little bit", "Very special", "Beyond words!"],
    correctAnswer: 2,
    successMessage: "That's right! Beyond words! ✨",
    wrongMessage: "Come on, you're beyond words special! ❤️",
  },
  {
    id: 4,
    question: "What's my favourite thing about you?",
    options: ["Your smile", "Your heart", "Absolutely everything"],
    correctAnswer: 2,
    successMessage: "You guessed it! Everything about you! 💕",
    wrongMessage: "Trick question! The answer is EVERYTHING! 😘",
  },
];
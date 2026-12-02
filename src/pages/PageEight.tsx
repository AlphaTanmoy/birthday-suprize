"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Sparkles, Trophy } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import { quizQuestions } from "@/data/quiz";

interface PageEightProps {
  onNext: () => void;
}

export default function PageEight({ onNext }: PageEightProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  const question = quizQuestions[currentQuestion];

  const correctCount = answers.filter(Boolean).length;

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);

    const isCorrect = answerIndex === question.correctAnswer;

    setAnswers((previous) => [...previous, isCorrect]);
  };

  const handleNextQuestion = () => {
    if (currentQuestion === quizQuestions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
    setSelectedAnswer(null);
  };

  const selectedCorrect =
    selectedAnswer === question?.correctAnswer;

  return (
    <main className="main-container">
      <motion.section
        className="surprise-card quiz-page-card"
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="quiz-decoration quiz-decoration-left">
          <Heart size={27} fill="currentColor" />
        </div>

        <div className="quiz-decoration quiz-decoration-right">
          <Sparkles size={30} />
        </div>

        <div className="quiz-header">
          <p className="birthday-eyebrow">LET'S HAVE SOME FUN</p>

          <h1 className="heading quiz-title">
            Birthday Quiz 🎀
          </h1>

          <p className="birthday-subtitle">
            Let's see how well you know yourself!
          </p>
        </div>

        {!finished ? (
          <>
            <div className="quiz-progress-info">
              <span>QUESTION {currentQuestion + 1}</span>
              <span>
                {currentQuestion + 1} / {quizQuestions.length}
              </span>
            </div>

            <div className="quiz-progress-track">
              <motion.div
                className="quiz-progress-fill"
                animate={{
                  width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
                }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={question.id}
                className="quiz-question-area"
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="quiz-question">
                  {question.question}
                </h2>

                <div className="quiz-options">
                  {question.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrectOption =
                      index === question.correctAnswer;

                    let optionClass = "quiz-option";

                    if (selectedAnswer !== null && isSelected) {
                      optionClass += isCorrectOption
                        ? " quiz-option-correct"
                        : " quiz-option-wrong";
                    }

                    if (
                      selectedAnswer !== null &&
                      !isSelected &&
                      isCorrectOption
                    ) {
                      optionClass += " quiz-option-correct";
                    }

                    return (
                      <motion.button
                        key={index}
                        type="button"
                        className={optionClass}
                        onClick={() => handleAnswer(index)}
                        disabled={selectedAnswer !== null}
                        whileHover={
                          selectedAnswer === null
                            ? { scale: 1.02, x: 4 }
                            : {}
                        }
                        whileTap={
                          selectedAnswer === null
                            ? { scale: 0.98 }
                            : {}
                        }
                      >
                        <span className="quiz-option-letter">
                          {String.fromCharCode(65 + index)}
                        </span>

                        <span>{option}</span>

                        {selectedAnswer !== null && isSelected && (
                          <span className="quiz-option-result">
                            {isCorrectOption ? "✓" : "✕"}
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {selectedAnswer !== null && (
                    <motion.div
                      className={`quiz-feedback ${
                        selectedCorrect
                          ? "quiz-feedback-success"
                          : "quiz-feedback-error"
                      }`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <span className="quiz-feedback-emoji">
                        {selectedCorrect ? "🥳" : "🥺"}
                      </span>

                      <p>
                        {selectedCorrect
                          ? question.successMessage
                          : question.wrongMessage}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>

            {selectedAnswer !== null && (
              <AnimatedButton onClick={handleNextQuestion}>
                {currentQuestion === quizQuestions.length - 1
                  ? "SEE MY RESULT ❤️"
                  : "NEXT QUESTION →"}
              </AnimatedButton>
            )}
          </>
        ) : (
          <motion.div
            className="quiz-result"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Trophy size={55} className="quiz-trophy" />

            <h2 className="quiz-result-title">
              You Did It! 🎉
            </h2>

            <p className="quiz-result-score">
              {correctCount} / {quizQuestions.length}
            </p>

            <p className="quiz-result-message">
              {correctCount === quizQuestions.length
                ? "Perfect score! You're absolutely amazing! ❤️"
                : "No matter the score, you're still the birthday star! 💖"}
            </p>

            <p className="quiz-result-note">
              And now... there's one final surprise waiting for you!
            </p>

            <AnimatedButton onClick={onNext}>
              OPEN FINAL SURPRISE 🎁
            </AnimatedButton>
          </motion.div>
        )}
      </motion.section>
    </main>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Sparkles, Trophy } from "lucide-react";

import AnimatedButton from "@/components/AnimatedButton";
import MediaDisplay from "@/components/MediaDisplay";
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

  // Result messages based on score
  const getResultMessage = () => {
    if (correctCount >= 3) {
      return {
        title: "WOW! YOU KNOW YOURSELF SO WELL! 🥳",
        message:
          "Look at you! Almost a perfect score! You're absolutely amazing, and you deserve all the happiness in the world! ❤️",
        emoji: "🏆",
      };
    }

    return {
      title: "AWWW, THAT WAS CUTE! 🥰",
      message:
        "Looks like you need to know yourself a little better! 😂 But don't worry, you're still the most special birthday star! 💖",
      emoji: "💕",
    };
  };

  const result = getResultMessage();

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
                  width: `${
                    ((currentQuestion + 1) / quizQuestions.length) * 100
                  }%`,
                }}
              />
            </div>

            {/* Question and answer options */}
            <motion.div
              key={question.id}
              className="quiz-question-container"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="quiz-question">
                {question.question}
              </h2>

              <div className="quiz-options">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrectOption = index === question.correctAnswer;

                  return (
                    <motion.button
                      key={index}
                      type="button"
                      className={`quiz-option ${
                        selectedAnswer !== null && isCorrectOption
                          ? "quiz-option-correct"
                          : isSelected
                            ? "quiz-option-wrong"
                            : ""
                      }`}
                      onClick={() => handleAnswer(index)}
                      disabled={selectedAnswer !== null}
                      whileHover={
                        selectedAnswer === null ? { scale: 1.03 } : {}
                      }
                      whileTap={
                        selectedAnswer === null ? { scale: 0.97 } : {}
                      }
                    >
                      <span className="quiz-option-letter">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span>{option}</span>

                      {selectedAnswer !== null && isCorrectOption && (
                        <span className="quiz-option-icon">✓</span>
                      )}

                      {isSelected && !selectedCorrect && (
                        <span className="quiz-option-icon">✕</span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Correct / Wrong GIF feedback */}
            <AnimatePresence>
              {selectedAnswer !== null && (
                <motion.div
                  className={`quiz-feedback ${
                    selectedCorrect
                      ? "quiz-feedback-success"
                      : "quiz-feedback-error"
                  }`}
                  initial={{ opacity: 0, y: 20, scale: 0.7 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.7 }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 15,
                  }}
                >
                  <MediaDisplay
                    src={
                      selectedCorrect
                        ? "/assets/gifs/s8.gif"
                        : "/assets/gifs/s9.gif"
                    }
                    alt={
                      selectedCorrect
                        ? "Happy reaction"
                        : "Wrong answer reaction"
                    }
                    className="quiz-reaction-gif"
                  />

                  <p>
                    {selectedCorrect
                      ? question.successMessage
                      : question.wrongMessage}
                  </p>
                </motion.div>
              )}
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
          /* Final quiz result */
          <motion.div
            className="quiz-result"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Trophy size={55} className="quiz-trophy" />

            <h2 className="quiz-result-title">
              {result.title}
            </h2>

            <p className="quiz-result-score">
              {correctCount} / {quizQuestions.length}
            </p>

            <p className="quiz-result-message">
              {result.message}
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

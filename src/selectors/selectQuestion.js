export const availableQuestion = (questions, str) => {
  let quiz = {
    quizTitle: "Punch Bag Module System",
    questions: questions,
    appLocale: {
      // "landingHeaderText": "<questionLength> Questions",
      question: "Question",
      startQuizBtn: "Start Punching",
      resultFilterAll: "All",
      resultFilterCorrect: "Correct",
      resultFilterIncorrect: "Incorrect",
      nextQuestionBtn: "Next",
      resultPageHeaderText:
        "You have completed the quiz. You got <correctIndexLength> out of <questionLength> questions.",
    },
  };

  if (str) {
    quiz.quizTitle = "Patton Certification System";
    quiz.appLocale.startQuizBtn = "Start Quiz";
  }

  return quiz;
};

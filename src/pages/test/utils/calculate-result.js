export const calculateResult = (quiz, selectedAnswers) => {
	let correct = 0;

	quiz.questions.forEach((question, questionIndex) => {
		const selectedIndex = selectedAnswers[questionIndex];
		if (selectedIndex === undefined) return;

		const selectedAnswer = question.answers[selectedIndex]
		if (selectedAnswer.isCorrect) correct++;
	})
	return correct;
};

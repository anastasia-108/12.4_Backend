const QuizModel = require('../models/quiz-models');

async function getQuiz() {
	return await QuizModel.find();
}

async function editQuiz(id, updateData) {
	return await QuizModel.findByIdAndUpdate(id, updateData, { new: true });
}

module.exports = {
	getQuiz,
	editQuiz,
};

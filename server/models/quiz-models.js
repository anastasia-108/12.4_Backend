const mongoose = require('mongoose');

//схема данных — описание структуры данных
//она позволяет mongoose валидировать данные на уровне приложение перед отправкой в БД
//если добавить данные напрямую в БД, валидация происходить не будет

const AnswerSchema = mongoose.Schema({
    text: {
        type: String,
        required: true
    },
	isCorrect: {
		type: Boolean,
        required: true
	}
});

const QuestionSchema = mongoose.Schema({
    text: {
        type: String,
        required: true
    },
	answers: [AnswerSchema]
});

const QuizSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
	questions: [QuestionSchema]
});

//модель данных — абстракция, с которой буду работать

const QuizModel = mongoose.model('Quiz', QuizSchema);

module.exports = QuizModel;

const express = require('express');
const mongoose = require('mongoose');
const { getQuiz, editQuiz } = require('./controllers/quiz-controllers');

const port = 5000;
const app = express();

app.use(express.json());
app.use(
	express.urlencoded({
		extended: true,
	}),
);

app.get('/api/quiz', async (req, res) => {
	try {
		const quiz = await getQuiz();
		res.json(quiz);
	} catch (error) {
		console.log('Server error: ', error);
		res.status(500).json({ error: 'Ошибка сервера' });
	}
});

app.put('/api/quiz/:id', async (req, res) => {
	try {
		const updatedQuiz = await editQuiz(req.params.id, req.body);
		if (!updatedQuiz) {
			return res.status(404).json({ error: 'Quiz not found' });
		}

		res.json(updatedQuiz);
	} catch (error) {
		console.log('Server error: ', error);
		res.status(500).json({ error: 'Ошибка обновления' });
	}
});

mongoose
	.connect('mongodb://anastasia:anastasia108@localhost:27017/test?authSource=admin')
	.then(() => {
		app.listen(port, () => {
			console.log('Server started on port 5000');
		});
	})
	.catch((error) => console.log(`MongoDB connection error: ${error}`));

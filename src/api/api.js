export const fetchQuiz = async () => {
	try {
		const res = await fetch('/api/quiz');

		if (!res.ok) {
			throw new Error('Ошибка запроса');
		}

		return await res.json();
	} catch (err) {
		console.log(err);
	}
};

export const editQuiz = async (quiz) => {
	try {
		await fetch(`/api/quiz/${quiz._id}`, {
			method: 'PUT',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(quiz),
		});
	} catch (err) {
		console.log(err);
	}
};

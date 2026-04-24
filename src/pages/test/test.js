import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Button, Title, Title2 } from '../../components';
import { calculateResult } from './utils';
import { Modal } from '../../components/modal/modal';
import { fetchQuiz } from '../../api/api';

const Buttons = styled.div`
	display: flex;
	gap: 7px;
	justify-content: center;
	margin-bottom: 20px;
`;

const AnswersContainer = styled.div`
	display: flex;
	flex-direction: column;
	margin-bottom: 15px;
	gap: 7px;
`;

const AnswerContainer = styled.div`
	padding: 10px;
	border: ${({ isSelected }) => (isSelected ? '1px solid #005fda' : '1px solid black')};
	border-radius: 6px;
	cursor: pointer;
	background: ${({ isSelected }) => (isSelected ? '#005fda' : 'white')};
	color: ${({ isSelected }) => (isSelected ? 'white' : 'black')};
`;

export const TestPage = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isFinished, setIsFinished] = useState(false);
	const [quiz, setQuiz] = useState(null);
	const [currentQuestion, setCurrentQuestion] = useState(0);
	const [selectedAnswers, setSelectedAnswers] = useState({});
	const [attemptId] = useState(() => Date.now());
	const [result, setResult] = useState(null);

	const persistAttempt = () => {
		const attempt = JSON.parse(localStorage.getItem('currentAttempt'));
		if (!attempt || attempt.answered === 0) return;

		const prevResult = JSON.parse(localStorage.getItem('quizResults')) || [];

		localStorage.setItem('quizResults', JSON.stringify([attempt, ...prevResult]));
		localStorage.removeItem('currentAttempt');

		return attempt;
	};

	const finishQuiz = () => {
		setIsFinished(true);
		const attempt = persistAttempt();
		if (!attempt) return;

		setResult({
			total: quiz.questions.length,
			correct: attempt.correct,
		});

		setIsModalOpen(true);
	};

	useEffect(() => {
		const loadQuiz = async () => {
			try {
				const dataQuiz = await fetchQuiz();

				if (Array.isArray(dataQuiz) && dataQuiz.length > 0) {
					setQuiz(dataQuiz[0]);
				}
			} catch (e) {
				console.log(e);
			}
		};

		loadQuiz();

		return () => {
			if (!isFinished) {
				persistAttempt();
			}
		};
	}, [isFinished]);

	if (!quiz) return <div>Загрузка</div>;

	const question = quiz.questions[currentQuestion];
	if (!question) return <div>Ошибка</div>;

	const handleSelect = (answerIndex) => {
		const updatedSelectedAnswers = {
			...selectedAnswers,
			[currentQuestion]: answerIndex,
		};
		setSelectedAnswers(updatedSelectedAnswers);
		saveProgress(updatedSelectedAnswers);
	};

	const saveProgress = (updatedSelectedAnswers) => {
		const answered = Object.keys(updatedSelectedAnswers).length;
		if (!quiz) return;
		const correct = calculateResult(quiz, updatedSelectedAnswers);

		const attempt = {
			id: attemptId,
			date: new Date().toISOString(),
			total: quiz.questions.length,
			correct,
			answered,
			answers: updatedSelectedAnswers,
		};

		localStorage.setItem('currentAttempt', JSON.stringify(attempt));
	};

	return (
		<>
			<Title>{quiz.title}</Title>
			<Title2>
				Вопрос {currentQuestion + 1}: {question.text}
			</Title2>
			<AnswersContainer>
				{question.answers.map((answer, index) => {
					const $isSelected = selectedAnswers[currentQuestion] === index;
					return (
						<AnswerContainer
							key={index}
							onClick={() => handleSelect(index)}
							isSelected={$isSelected}
						>
							{answer.text}
						</AnswerContainer>
					);
				})}
			</AnswersContainer>
			<Buttons>
				<Button
					disabled={currentQuestion === 0}
					onClick={() => setCurrentQuestion((prev) => prev - 1)}
				>
					Предыдущий вопрос
				</Button>
				{currentQuestion < quiz.questions.length - 1 ? (
					<Button
						disabled={selectedAnswers[currentQuestion] === undefined}
						onClick={() => setCurrentQuestion((prev) => prev + 1)}
					>
						Следующий вопрос
					</Button>
				) : (
					<Button
						disabled={selectedAnswers[currentQuestion] === undefined}
						onClick={finishQuiz}
					>
						Завершить
					</Button>
				)}
			</Buttons>
			{isModalOpen && (
				<Modal
					result={result}
					onClose={() => setIsModalOpen(false)}
					setCurrentQuestion={setCurrentQuestion}
					setSelectedAnswers={setSelectedAnswers}
				/>
			)}
		</>
	);
};

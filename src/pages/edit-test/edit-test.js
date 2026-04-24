import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Button, LinkButton, Title2 } from '../../components';
import { fetchQuiz, editQuiz } from '../../api/api';
import { useNavigate } from 'react-router-dom';

const MetaRowContainer = styled.div`
	display: flex;
	gap: 7px;
	justify-content: space-between;
	align-items: center;
	margin: ${({ mrg = '0' }) => mrg};
	padding-bottom: 7px;
`;

const Quiz = styled.div`
	display: flex;
	flex-direction: column;
	width: 100%;
	margin: 0px auto;
`;

const QuestuionCard = styled.details`
	padding: 15px;
	background: #fff;
	border: 1px solid #000000;
	border-radius: 6px;
	margin-bottom: 7px;
`;

const Summary = styled.summary`
	width: ${({ width = '100%' }) => width};
	padding-bottom: 7px;
	font-weight: 600;
`;

const Input = styled.input`
	width: ${({ width = '100%' }) => width};
	padding: 7px 12px;
	border: 1px solid #000000;
	border-radius: 6px;
	color: ${({ color = '#000' }) => color};
	background-color: ${({ bgcolor = '#fff' }) => bgcolor};
`;

const Сheckbox = styled.input`
	cursor: pointer;
	width: 18px;
	height: 18px;
`;

export const EditTestPage = () => {
	const [quiz, setQuiz] = useState(null);
	const [newAnswers, setNewAnswers] = useState({});

	const navigate = useNavigate();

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
	}, []);

	if (!quiz) return <div>Загрузка</div>;

	const questions = quiz.questions || [];

	const handleQuestionChange = (questionIndex, value) => {
		const updatedQuestions = quiz.questions.map((question, index) => {
			if (index !== questionIndex) return question;
			return {
				...question,
				text: value,
			};
		});

		setQuiz((prev) => ({ ...prev, questions: updatedQuestions }));
	};

	const handleAnswerChange = (questionIndex, answerIndex, value) => {
		const updatedQuestions = quiz.questions.map((question, qIndex) => {
			if (qIndex !== questionIndex) return question;
			return {
				...question,
				answers: question.answers.map((answer, aIndex) => {
					if (aIndex !== answerIndex) return answer;
					return {
						...answer,
						text: value,
					};
				}),
			};
		});

		setQuiz((prev) => ({ ...prev, questions: updatedQuestions }));
	};

	const handleCorrectAnswerChange = (questionIndex, answerIndex) => {
		const updatedQuestions = quiz.questions.map((question, qIndex) => {
			if (qIndex !== questionIndex) return question;
			return {
				...question,
				answers: question.answers.map((answer, aIndex) => {
					return {
						...answer,
						isCorrect: aIndex === answerIndex,
					};
				}),
			};
		});

		setQuiz((prev) => ({ ...prev, questions: updatedQuestions }));
	};

	const handleNewAnswerChange = (questionIndex, value) => {
		setNewAnswers({
			...newAnswers,
			[questionIndex]: value,
		});
	};

	const addQuestion = () => {
		const newQuestion = {
			text: '',
			answers: [],
		};

		setQuiz((prev) => ({ ...prev, questions: [...prev.questions, newQuestion] }));
	};

	const removeQuestion = (questionIndex) => {
		if (quiz.questions.length <= 1) {
			alert('Должен быть хотя бы один вопрос');
			return;
		}
		const updatedQuestions = quiz.questions.filter(
			(question, qIndex) => qIndex !== questionIndex,
		);
		setQuiz((prev) => ({ ...prev, questions: updatedQuestions }));
	};

	const addAnswer = (questionIndex) => {
		const text = newAnswers[questionIndex];

		if (!text || !text.trim()) return;

		const updatedQuestions = quiz.questions.map((question, qIndex) => {
			if (qIndex !== questionIndex) return question;
			return {
				...question,
				answers: [
					...question.answers,
					{
						text,
						isCorrect: false,
					},
				],
			};
		});

		setQuiz((prev) => ({ ...prev, questions: updatedQuestions }));

		setNewAnswers((prev) => ({ ...prev, [questionIndex]: '' }));
	};

	const removeAnswer = (questionIndex, answerIndex) => {
		const updatedQuestions = quiz.questions.map((question, qIndex) => {
			if (qIndex !== questionIndex) return question;
			return {
				...question,
				answers: question.answers.filter(
					(answer, aIndex) => aIndex !== answerIndex,
				),
			};
		});

		setQuiz((prev) => ({ ...prev, questions: updatedQuestions }));
	};

	const validateQuiz = (quiz) => {
		return quiz.questions.every((question) => {
			if (!question.text?.trim()) return false;

			if (!question.answers || question.answers.length === 0) return false;

			const hasEmptyAnswer = question.answers.some(
				(answer) => !answer.text?.trim(),
			);
			if (hasEmptyAnswer) return false;

			const hasCorrect = question.answers.some((answer) => answer.isCorrect);
			if (!hasCorrect) return false;

			return true;
		});
	};

	const handleSave = async () => {
		if (!validateQuiz(quiz)) {
			alert('Заполните все вопросы и ответы корректно');
			return;
		}

		await editQuiz(quiz);

		const updatedQuiz = await fetchQuiz();
		if (Array.isArray(updatedQuiz) && updatedQuiz.length > 0) {
			setQuiz(updatedQuiz[0]);
			navigate(0);
		}
	};

	return (
		<div>
			<MetaRowContainer>
				<Title2 mrgb="0px">Редактировать {quiz.title}</Title2>
				<Button
					width="200px"
					bgc="#000"
					color="#fff"
					onClick={() => addQuestion()}
				>
					Добавить вопрос
				</Button>
			</MetaRowContainer>
			<Quiz>
				{questions.map((question, questionIndex) => {
					return (
						<QuestuionCard key={question.id || questionIndex}>
							<Summary>Вопрос {questionIndex + 1}</Summary>
							<MetaRowContainer mrgb="0px">
								<Input
									color="#fff"
									bgcolor="#000"
									value={question.text}
									placeholder="Вариант ответа"
									onChange={(event) =>
										handleQuestionChange(
											questionIndex,
											event.target.value,
										)
									}
								/>
								<Button
									width="200px"
									bgc="#000"
									color="#fff"
									onClick={() => {
										removeQuestion(questionIndex);
									}}
								>
									Удалить вопрос
								</Button>
							</MetaRowContainer>
							<MetaRowContainer mrgb="0px">
								<Input
									value={newAnswers[questionIndex] || ''}
									placeholder="Добавить вариант ответа"
									onChange={(event) => {
										handleNewAnswerChange(
											questionIndex,
											event.target.value,
										);
									}}
								/>
								<Button
									width="110px"
									bgc="#fff"
									color="#000"
									disabled={newAnswers[questionIndex] ? false : true}
									onClick={() => {
										addAnswer(questionIndex);
									}}
								>
									Добавить
								</Button>
							</MetaRowContainer>
							{question.answers?.map((answer, answerIndex) => {
								return (
									<MetaRowContainer mrgb="0px" key={answerIndex}>
										<Сheckbox
											name={`question-${questionIndex}`}
											type="radio"
											checked={answer.isCorrect}
											onChange={(event) =>
												handleCorrectAnswerChange(
													questionIndex,
													answerIndex,
													event.target.checked,
												)
											}
										/>
										<Input
											value={answer.text}
											placeholder="Вариант ответа"
											onChange={(event) =>
												handleAnswerChange(
													questionIndex,
													answerIndex,
													event.target.value,
												)
											}
										/>
										<Button
											width="110px"
											bgc="#fff"
											color="#000"
											onClick={() => {
												removeAnswer(questionIndex, answerIndex);
											}}
										>
											Удалить
										</Button>
									</MetaRowContainer>
								);
							})}
						</QuestuionCard>
					);
				})}
			</Quiz>
			<MetaRowContainer>
				<LinkButton to="/" bgc="#fff" color="#000">
					На главную
				</LinkButton>
				<Button
					bgc="#000"
					color="#fff"
					onClick={() => {
						handleSave();
					}}
				>
					Завершить
				</Button>
			</MetaRowContainer>
		</div>
	);
};

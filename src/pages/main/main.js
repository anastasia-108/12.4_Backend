import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Button, LinkButton, Title2 } from '../../components';

const Buttons = styled.div`
	display: flex;
	weigh: 100%;
	gap: 7px;
	justify-content: center;
	margin-bottom: 20px;
`;

const Results = styled.div`
	display: flex;
	flex-direction: column;
	gap: 7px;
`;

const ResultContainer = styled.div`
	display: flex;
	weigh: 100%;
	justify-content: space-between;
	gap: 7px;
	padding: 10px;
	margin-bottom: 7px;
	border: 1px solid black;
	border-radius: 6px;
`;

export const MainPage = () => {
	const [historyOfTestResults, setHistoryOfTestResults] = useState([]);

	useEffect(() => {
		const testResults = JSON.parse(localStorage.getItem('quizResults')) || [];
		setHistoryOfTestResults(testResults);
	}, []);

	return (
		<>
			<Buttons>
				<LinkButton to="/test">Запустить тест</LinkButton>
				<LinkButton to="/test/edit">Редактировать тест</LinkButton>
			</Buttons>
			<Title2>История прохождения теста</Title2>
			<Results>
				{historyOfTestResults.map((item, index) => (
					<ResultContainer key={index}>
						<div>{new Date(item.date).toLocaleString()}</div>
						<div>
							Пройдено {item.answered} из {item.total}
						</div>
						<div>
							Верно {item.correct} из {item.total}
						</div>
					</ResultContainer>
				))}
			</Results>
			<Button
				disabled={historyOfTestResults.length === 0}
				onClick={() => {
					setHistoryOfTestResults([]);
					localStorage.removeItem('quizResults');
				}}
				bgc="#ffffff"
				color="#000000"
			>
				Очистить историю
			</Button>
		</>
	);
};

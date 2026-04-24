import styled from 'styled-components';
import { Title2 } from '../ui/title/title2';
import { Button } from '../ui/button/button';
import { useNavigate } from 'react-router-dom';

const ModalContainer = styled.div`
	position: fixed;
	z-index: 10;
	top: 0;
	right: 0;
	left: 0;
	bottom: 0;
	background-color: #fff;
`;

const Box = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	height: 100%;
	justify-content: center;
`;

const Buttons = styled.div`
	display: flex;
	gap: 7px;
`;

export const Modal = ({
	result,
	onClose,
	setCurrentQuestion,
	setSelectedAnswers,
}) => {
	const navigate = useNavigate();

	if (!result) return null;

	const onClick = (url) => {
		localStorage.removeItem('currentAttempt');
		onClose();
		setCurrentQuestion(0);
		setSelectedAnswers({});
		navigate(url);
	};

	return (
		<ModalContainer>
			<Box>
				<Title2>Правильных ответов:</Title2>
				<Title2>
					{result.correct} из {result.total}
				</Title2>
				<Buttons>
					<Button width="250px" onClick={() => onClick('/')}>
						На главную
					</Button>
					<Button width="250px" onClick={() => onClick('/test')}>
						Пройти еще раз
					</Button>
				</Buttons>
			</Box>
		</ModalContainer>
	);
};

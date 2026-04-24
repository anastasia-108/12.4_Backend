import styled from 'styled-components';

export const Button = styled.button`
	padding: 7px 12px;
	width: ${({ width = '100%' }) => width};
	background-color: ${({ bgc = '#000000' }) => bgc};
	color: ${({ color = '#ffffff' }) => color};
	border: 1px solid #000000;
	border-radius: 6px;

	cursor: pointer;

	font-size: 14px;
	font-weight: 500;
	text-decoration: none;
	text-align: center;

	&:hover {
		opacity: 0.5;
	}

	&:disabled {
		opacity: 0.2;
		cursor: default;
	}
`;

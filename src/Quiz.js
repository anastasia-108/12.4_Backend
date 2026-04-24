import { Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import { MainPage, TestPage, EditTestPage } from './pages';

const Page = styled.div`
	min-height: 100%;
	max-width: 1000px;
	margin: 0 auto;
	padding: 50px 0;
`;

export const Quiz = () => {
	return (
		<Page>
			<Routes>
				<Route path="/" element={<MainPage />} />
				<Route path="/test" element={<TestPage />} />
				<Route path="/test/edit" element={<EditTestPage />} />
			</Routes>
		</Page>
	);
};

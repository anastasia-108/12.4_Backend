import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Button } from './button';

export const LinkButton = styled(Button).attrs({
	as: Link,
})``;

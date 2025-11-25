import { useContext } from 'react';
import { ThemeContext } from '../context';
import { createGlobalStyle } from 'styled-components';

const StyledGlobalStyle = createGlobalStyle`
  body {
    font-family: 'Trebuchet MS', Helvetica, sans-serif;
    background-color: ${({ isDarkMode }) => (isDarkMode ? '#0D192B' : 'white')};
    color: ${({ isDarkMode }) => (isDarkMode ? 'white' : 'black')};
    margin: 0;
    padding: 0;
  }
`;

function GlobalStyle() {
  const { theme } = useContext(ThemeContext);
  return <StyledGlobalStyle isDarkMode={theme === 'dark'} />;
}

export default GlobalStyle;

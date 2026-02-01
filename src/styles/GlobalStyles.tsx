import { createGlobalStyle } from "styled-components";
import { myTheme } from "../components/Theme.styled";

export const GlobalStyles = createGlobalStyle`
*,
*::before,
*::after {
margin: 0;
padding 0;
box-sizing: border-box;
}
body {
    background-color: ${myTheme.colors.grey.dark};
    margin: 0;
    display: flex;
    justify-content: center; 
    align-items: center;     
    min-width: 300px;
    min-height: 350px;
  }
`;

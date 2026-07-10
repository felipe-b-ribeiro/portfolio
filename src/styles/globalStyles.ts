import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
    
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    html, body {
        font-family: 'Inconsolata', monospace;
        min-height: 100dvh;
        min-width: 100dvw;
        overflow: hidden;
    }
    
    a {text-decoration: none;}
`;

export default GlobalStyles;
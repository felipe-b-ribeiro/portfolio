import styled, { keyframes } from "styled-components";

const pulseAnimation = keyframes`
    0% {opacity: 0;}
    49% {opacity: 0;}
    50% {opacity: 1;}
    99% {opacity: 1;}
    100% {opacity: 0;}
`

export const SC_PillMenu = styled.nav`
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-radius: 999px;
    position: fixed;
    background-color: black;
    padding: 0px 20px;
    top: 15px;
    left: 50%;
    transform: translateX(-50%);
    box-shadow: 0px 0px 10px 0px rgba(255,255,255,255.75);
    min-width: 50%;
    height: fit-content;

    @media (max-width: 1024px) {min-width: 80%}

    > * {color: #29B50D;}
    > h1 {
        font-size: clamp(13px, 2vw + 4px, 23px);
        text-wrap: nowrap;
        > b {animation: ${pulseAnimation} 1s ease-in-out infinite;}
    }
    > span {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        
        > a > svg { max-width: clamp(17px, 2vw + 4px, 23px);}
    }
`;
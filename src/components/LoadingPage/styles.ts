import styled, { keyframes } from 'styled-components';

const rotateAnimation = keyframes`
    0% {transform: rotate(0deg)}
    100% {transform: rotate(360deg)}
`

export const SC_LoadingPage = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100dvh;
    width: 100dvw;
    background-color: #000000ff;
    position: fixed;
    inset: 0;
    z-index: 99;

    > div {
        background-color: transparent;
        border-top: 1px solid #29B50D;
        animation: ${rotateAnimation} 1s ease-in-out infinite;
    }
`
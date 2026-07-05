import styled, { keyframes } from "styled-components";

const pulseAnimation = keyframes`
    0% {opacity: 1;}
    49% {opacity: 1;}
    50% {opacity: 0;}
    99% {opacity: 0;}
    100% {opacity: 1;}
`

export const SC_CenterMenu = styled.article`
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-radius: 20px;
    position: fixed;
    background-color: black;
    padding: 25px 40px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0px 0px 10px 0px rgba(255,255,255,255.75);
    height: fit-content;

    > button {
        background-color: transparent;
        border: none;
        outline: none;
        color: #29B50D;
        font-family: var(--font-inconsolata), monospace;
        font-size: clamp(20px, 2vw + 4px, 33px);
        text-align: left;
        cursor: pointer;
        padding: 0;
        transition: all 0.2s ease-in-out;
        &:focus {
            transform: translateX(10px);
            &::before {
                content: ">";
                margin-right: 10px;
                color: #29B50D;
                animation: ${pulseAnimation} 1s infinite;
            }
        }
    }
`
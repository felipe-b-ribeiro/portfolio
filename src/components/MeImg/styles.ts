import styled, { keyframes } from 'styled-components';

const pulseAnimation = keyframes`
    0%, 100% {filter: drop-shadow(0px 0px 0px rgba(255,255,255,255.75))}
    50% {filter: drop-shadow(0px 0px 10px rgba(255,255,255,255.75))}
`

export const SC_ImageWrapper = styled.div`
    position: fixed;
    left: 1vw;
    bottom: 0;
    width: 40vw;
    aspect-ratio: 1 / 1;
    z-index: 3;
    pointer-events: none;

    &.big {transform: scale(1.2)}

    @media (max-width: 1024px) {
        left: 50%;
        transform: translateX(-55%);
        width: 80vw;
    }
    
    > img { animation: ${pulseAnimation} 4s ease-in-out infinite; }


`
import styled from "styled-components";

export const SC_AboutMeContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-radius: 20px;
    position: fixed;
    left: 33%;
    bottom: 10vh;
    background-color: black;
    padding: 25px;
    border: 1px solid #ffffff;
    height: 70vh;
    width: 60vw;
    overflow: auto;
    scroll-behavior: smooth;
    -webkit-mask-image: -webkit-radial-gradient(white, black);
    mask-image: radial-gradient(white, black);

    &::-webkit-scrollbar {width: 10px;}

    &::-webkit-scrollbar-track {background: transparent;}

    &::-webkit-scrollbar-thumb {
        background-color: #29B50Dff;
        border-radius: 4px;
        &:hover {background-color: rgba(35, 153, 12, 0.83)}
    }

    @media (max-width: 1024px) {
        left: 50%;
        transform: translateX(-50%);
        width: 90vw;
    }

    > h1 {
        font-size: clamp(13px, 2.5vw + 4px, 23px);
        text-wrap: nowrap;
        color: #29B50D;
    }
    > p {
        font-size: clamp(13px, 2.5vw + 4px, 17px);
        max-width: 95%;
        text-align: justify;
        color: #29B50D;
        margin-left: 10px;
    }
`
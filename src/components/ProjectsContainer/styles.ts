import styled from "styled-components";

export const SC_ProjectsContainer = styled.div`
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

    > button {
        display: flex;
        align-items: center;
        background-color: black;
        border-radius: 50%;
        padding: 10px;
        width: 40px;
        height: 40px;
        box-shadow: 0px 0px 10px 0px rgba(255,255,255,255.75);
        position: absolute;
        top: 0;
        left: -50px;
        cursor: pointer;
    }

    > .project-grid {
        width: 100%;
        height: fit-content;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 5px;

        @media (max-width: 1024px) {
            grid-template-columns: repeat(1, 1fr);
            gap: 15px;
        }
        > .projects-wrapper {
            width: 100%;
            height: 100%;
            border: 1px solid #29B50D;
            border-radius: 15px;
            > .carousel-wrapper {
                position: relative;
                > img {
                    width: 100%;
                    height: auto;
                    aspect-ratio: 16 / 9;
                    object-position: top;
                    object-fit: cover;
                    border-radius: 15px 15px 0 0;
                    border-bottom: 1px solid #29B50D;
                }
                > .previous-button, .next-button {
                    top: 50%;
                    transform: translateY(-50%);
                    position: absolute;
                    cursor: pointer;
                    background-color: black;
                    border: none;
                    outline: 1px solid #29B50D;
                    padding: 10px 2px;
                    border-radius: 10px;
                    box-shadow: 0px 0px 1px 0px rgba(255,255,255,255.75);
                    &:hover {background-color: #393b39;}
                }
                > .previous-button {left: 7px;}
                > .next-button {right: 7px;}
            }
            > .links-wrapper {
                display: flex;
                align-items: center;
                gap: 5px;
                padding: 5px 10px;
                margin-bottom: 5px;
                > a {
                    display: inline-flex;
                    align-items: center;
                    padding: 5px;
                    border-radius: 10px;
                    background-color: #29B50D;
                    border: 1px solid #29B50D;
                    gap: 5px;
                    text-decoration: none;
                    color: black;
                    &:hover {
                        background-color: transparent;
                        color: #29B50D;
                        > svg {fill: #29B50D;}
                    }
                }
            }
            > .pointer-wrapper {
                display: flex;
                align-items: center;
                justify-content: center;
                padding-top: 10px;
                gap: 4px;
                > .pointer {
                    border: none;
                    outline: none;
                    width: clamp(5px, 1vw + 4px, 10px);
                    aspect-ratio: 1 / 1;
                    border-radius: 50%;
                    background-color: #ffffff;
                    cursor: pointer;
                    &:hover {background-color: #8f8f8f;}
                    &.active {
                        background-color: #29B50D;
                        &:hover {background-color: #1f860b;}
                    }
                }
            }
            > h3 {
                color: #29B50D;
                margin: 15px 0 10px 20px;
            }
            > ul {
                color: #29B50D;
                margin: 0 20px 10px 40px;
                max-width: 90%;
                display: flex;
                flex-direction: column;
                gap: 8px;
                > li {text-align: justify;}
            }
        }
    }

    > h1 {
        font-size: clamp(13px, 2.5vw + 4px, 23px);
        text-wrap: nowrap;
        color: #29B50D;
    }
`;
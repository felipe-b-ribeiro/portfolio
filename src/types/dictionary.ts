export type Dictionary = {
    metadata: {
        title: string,
        description: string
    },
    
    routes: {
        home: string,
        projects: string,
        about: string,
    }
    meImg: {
        alt: string
    }
    pillMenu: {
        title: string,
    }
    centerMenu: {
        itens: string[],
    }
    projects: {
        title: string,
        [key: number]: {
            title: string,
            bulletPoints: string[],
        }
    }
    aboutMe: {
        title: string,
        paragraphs: string[]
    }
}
export type Dictionary = {
    metadata: {
        title: string,
        description: string
    },
    routes: {
        home: string,
        projects: string,
        about: string,
        leetcode: string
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
}
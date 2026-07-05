'use client'

import { useLocale } from '@/context/LocaleProvider'

type routes = {
    home: string,
    projects: string,
    about: string,
    leetcode: string
}

const clientButton = ({item, i, routes}: {item: string, i: number, routes: routes}) => {
    
    const locale = useLocale();

    const linkMap: Record<number, string> = {
        0: `${locale}/${routes.projects}`,
        1: `${locale}/${routes.about}`,
        2: `${locale}/${routes.leetcode}`
    }

    return (
    <button
        type="button"
        key={item}
        autoFocus={i === 0 ? true : undefined}
        onClick={() => {window.location.href = linkMap[i]}}
        >
        {item}
    </button>
  )
}

export default clientButton
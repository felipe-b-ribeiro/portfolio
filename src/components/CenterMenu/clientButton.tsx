'use client'

import Link from 'next/link'
import { useLocale } from '@/context/LocaleProvider'

type routes = {
    home: string,
    projects: string,
    about: string
}

const clientButton = ({item, i, routes}: {item: string, i: number, routes: routes}) => {
    
    const locale = useLocale();

    const linkMap: Record<number, string> = {
        0: `${locale}/${routes.projects}`,
        1: `${locale}/${routes.about}`,
    }

    return (
    <Link
     key={item}
     autoFocus={i === 0 ? true : undefined}
     href={linkMap[i]}
    >
      {item}
    </Link>
  )
}

export default clientButton
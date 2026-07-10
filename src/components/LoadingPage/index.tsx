'use client'

import { useEffect, useState } from 'react'
import { SC_LoadingPage } from "./styles";

const LoadingPage = () => {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 500)
    return () => clearTimeout(timer)
  }, [])

  if (!show) return null

  return (
    <SC_LoadingPage>
      <div></div>
    </SC_LoadingPage>
  )
}

export default LoadingPage
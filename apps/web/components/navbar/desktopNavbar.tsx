'use client'

import { cn } from '@/lib/utils'
import { PropsWithChildren, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

type Props = PropsWithChildren

const DesktopNavbar = (props: Props) => {

  const path = usePathname()

  const [scrollPos, setScrollPos] = useState(0)

  const handleScroll = () => {
    setScrollPos(window.scrollY)
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  })

  const isScrollDown = scrollPos > 10
  const isHome = path === '/'

  return (
    <nav className={cn('fixed top-0 left-0 right-0 text-white z-50 bg-transparent hidden sm:block', {
      "bg-white text-gray-700 shadow-md": isScrollDown || !isHome
    })}>
      <div className='flex items-center p-4 container mx-auto'>
        {props.children}
      </div>

      <hr className='border-b border-gray-100 opacity-25' />
    </nav>
  )
}

export default DesktopNavbar
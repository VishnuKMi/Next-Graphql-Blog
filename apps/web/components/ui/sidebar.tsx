'use client'

import { cn } from '@/lib/utils'
import { PropsWithChildren, ReactNode, useState } from 'react'

type Props = PropsWithChildren<{
  triggerIcon: ReactNode
  triggerClassName?: string
}>

const Sidebar = (props: Props) => {
  const [show, setShow] = useState(false)

  return (
    <>
      {/* Hamburger Button */}
      <button
        className={cn('z-50 relative', props.triggerClassName)}
        onClick={() => setShow(prev => !prev)}
      >
        {props.triggerIcon}
      </button>

      {/* Backdrop/Overlay */}
      {show && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setShow(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        'fixed top-0 z-50 w-60 min-h-screen bg-white shadow-lg transition-transform duration-300 ease-in-out md:hidden',
        {
          '-translate-x-full': !show,
          'translate-x-0': show
        }
      )}>
        {props.children}
      </div>
    </>
  )
}

export default Sidebar
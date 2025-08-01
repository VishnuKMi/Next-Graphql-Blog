import { PropsWithChildren } from 'react'
import Sidebar from '../ui/sidebar'
import { Bars3Icon } from '@heroicons/react/20/solid'

type Props = PropsWithChildren

const MobileNavbar = (props: Props) => {
  return (
    <div className='sm:hidden'>
      <Sidebar
        triggerIcon={<Bars3Icon className='w-4 h-4' />}
        triggerClassName='fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md'
      >
        {props.children}
      </Sidebar>
    </div>
  )
}

export default MobileNavbar
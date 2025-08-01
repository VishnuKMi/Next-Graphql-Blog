'use client'

import { ComponentProps, PropsWithChildren } from 'react'
import { Button } from './ui/button'
import { useFormStatus } from 'react-dom'

type Props = PropsWithChildren<ComponentProps<typeof Button>>

const SubmitButton = ({ children, ...props }: Props) => {

  const { pending } = useFormStatus()

  return (
    <Button {...props} type='submit' aria-disabled={pending}>
      {pending ? <span className='animate-pulse'>Submitting</span> : children}
    </Button>
  )
}

export default SubmitButton

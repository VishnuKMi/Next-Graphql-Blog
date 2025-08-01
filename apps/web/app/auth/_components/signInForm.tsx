'use client'

import { useActionState } from 'react'
import SubmitButton from '@/components/SubmitButton'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { signIn } from '@/lib/actions/auth'

const SignInForm = () => {

   const [state, action] = useActionState(signIn, undefined)

  return (
    <form action={action} className='flex flex-col gap-2'>
      {!!state?.message && <p className='text-red-500 text-sm'>{state.message}</p>}

      <div>
        <Label htmlFor='email'>Email</Label>
        <Input id='email' name='email' type='email' placeholder='john@example.com' defaultValue={state?.data.email} />
      </div>
      {!!state?.errors?.email && <p className='text-red-500 text-sm'>{state.errors.email}</p>}

      <div>
        <Label htmlFor='password'>Password</Label>
        <Input id='password' name='password' type='password' />
      </div>
      {!!state?.errors?.password && (
        <div className='text-sm text-red-500'>
          <p>Password Must:</p>
          <ul>{state.errors.password.map((err) => (
            <li key={err}>{err}</li>
          ))}</ul>
        </div>
      )}

      <SubmitButton>Sign In</SubmitButton>
    </form>
  )
}

export default SignInForm

import Link from 'next/link'
import SignInForm from '../_components/signInForm'
import { Button } from '@/components/ui/button'
import { BACKEND_URL } from '@/lib/constants'

const SignInPage = () => {
  return (
    <div className='bg-white p-8 rounded-md shadow-md gap-3 w-96 flex flex-col justify-center items-center'>
      <h2 className='text-center text-2xl font-bold mb-4'>Sign In</h2>
      <SignInForm />
      <Link href={"/auth/forgot"}>Forgot Your Password?</Link>
      <Button>
        <a href={`${BACKEND_URL}/auth/google/login`}>Sign In With Google</a>
      </Button>

      {/* <div>
        <p>First time here?</p>
        <Link href={"/auth/signup"}>Sign Up</Link>
      </div> */}
    </div>
  )
}

export default SignInPage

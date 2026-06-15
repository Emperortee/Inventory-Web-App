'use client';
import { useActionState } from 'react';
import { signInWithEmail } from './actions';
export default function SignInForm() {
  const [state, formAction, isPending] = useActionState(signInWithEmail, null);
  return (
    <form action={formAction}
      className="flex flex-col gap-5 min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-purple-100">
      <div className="w-sm">
       <h1 className="mt-10 text-center text-2xl/9 font-bold text-black">Sign in to your account</h1>
      </div>
      <div className='flex flex-col gap-1.5 w-sm'>
        <label htmlFor="email" className="block text-sm font-medium text-black-100">Email address</label>
        <input id="email" name="email" type="email" required placeholder="john@my-company.com"
          className="block rounded-md w-full bg-white px-2 py-1.5 placeholder:text-gray-300 text-black outline-1 outline-black/10  focus:outline-indigo-500"/>
      </div>
      <div className='flex flex-col gap-1.5 w-sm'>
        <label htmlFor="password" className="block text-sm font-medium text-black-100">Password</label>
        <input id="password" name="password" type="password" required placeholder="*****"
          className="block rounded-md w-full bg-white px-2 py-1.5 placeholder:text-gray-300 text-black outline-1 outline-black/10  focus:outline-indigo-500"/>
      </div>
      {state?.error && (
        <div className="rounded-md px-3 py-2 text-sm text-red-500">
          {state.error}
        </div>
      )}
      <button type="submit" disabled={isPending}
        className="flex w-sm justify-center rounded-md bg-purple-600 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400">
        Sign in
      </button>
    </form>
  );
}
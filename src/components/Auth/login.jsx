import React from 'react';
import Login from './components/Auth/Login'

function login() {
  return (
    <>
    <div className='flex h-screen items-center justify-center'>
        <div className='border-2 border-red-600 p-20'>
            <form className='flex flex-col items-center justify-center'>
                <input className="border-2 border-red-600 rounded-full text-xl py-3 px-5 "type="email" placeholder='Enter your email'/>
                <input className="border-2 border-red-600 rounded-full text-xl py-3 px-5 "type="password" placeholder='Enter your password' />
                <button className="mt-5 border-2 border-red-600 rounded-full text-xl py-3 px-5 ">Login in</button>
            </form>
        </div>
    </div>
    </>
  )
}

export default login
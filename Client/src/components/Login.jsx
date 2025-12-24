import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Login = ({setShowLogin}) => {

  
  const submitHandler = async (event)=>{
    event.preventDefault();
  }


  return (
    <div onClick={()=> setShowLogin(false)} className='fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center text-sm text-gray-600 bg-black/50'>
          <main className="flex items-center justify-center w-full px-4">
            <form onSubmit={submitHandler} onClick={e=> e.stopPropagation()} className="flex w-full flex-col bg-white p-10 max-w-96 rounded-lg">
        
                <a href="#" className="mb-8" title="Go to PrebuiltUI">
                    <img src={assets.logo}/>
                </a>
        
                <h2 className="text-4xl font-medium text-primary">Login</h2>
        
                <p className="mt-4 text-base text-gray-500/90">
                    Please enter email and password to access.
                </p>
        
                <div className="mt-10">
                    <label className="font-medium">Email</label>
                    <input
                        placeholder="Please enter your email"
                        className="mt-2 rounded-md ring ring-gray-200 focus:ring-2 focus:ring-indigo-600 outline-none px-3 py-3 w-full"
                        required
                        type="email"
                        name="email"
                    />
                </div>
        
                <div className="mt-6">
                    <label className="font-medium">Password</label>
                    <input
                        placeholder="Please enter your password"
                        className="mt-2 rounded-md ring ring-gray-200 focus:ring-2 focus:ring-indigo-600 outline-none px-3 py-3 w-full"
                        required
                        type="password"
                        name="password"
                    />
                </div>
        
                <button
                    type="submit"
                    className="mt-8 py-3 w-full cursor-pointer rounded-md bg-indigo-600 text-white transition hover:bg-indigo-700"
                >
                    Login
                </button>
                <p className='text-center py-8'>
                    Don't have an account? <a href="/signup" className="text-indigo-600 hover:underline">Sign up</a>
                </p>
            </form>
        </main>
    </div>
  )
}

export default Login
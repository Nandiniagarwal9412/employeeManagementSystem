import React, { useState } from 'react'

const Login = (props) => {
   
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState(" ")
const submitHandler=(e)=>{
e.preventDefault();
props.handleLogin(email,password)
setEmail("")
setPassword("")

}
  return (
    <div className='flex items-center justify-center h-screen w-screen bg-black'>
     <div className='border-2 border-emerald-600  p-20  rounded-xl'>
        <form 
        onSubmit={(e)=>{
            submitHandler(e);
        }}
        className='flex flex-col items-center justify-center'>
            <input 
            value={email}
            onChange={(e)=>{
             setEmail(e.target.value)
            }}
            required className=' bg-transparent border-2 border-emerald-600 rounded-full py-3 px-5 text-xl text-white outline-none placeholder:text-gray-400 ' type="email" placeholder='Enter your Email' />
            <input 
            value={password}
            onChange={(e)=>{
              setPassword(e.target.value)
            }}
            required className=' bg-transparent border-2 border-emerald-600 rounded-full py-3 px-5 text-xl text-white outline-none placeholder:text-gray-400 mt-3' type="password" placeholder='Enter password' />
            <button className='text-white bg-emerald-600 rounded-full py-3 px-14 text-xl outline-none mt-5 border-none'>Login</button>
        </form>
     </div>
    </div>
  )
}

export default Login


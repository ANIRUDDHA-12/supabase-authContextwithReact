import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserAuth } from '../context/AuthContext'

function SignUp() {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [error,setError]=useState("")
    const [loading,setLoading]=useState("")

    const {session,signUpNewUser}=UserAuth()
    const navigate=useNavigate()
    console.log(session)

    const handleSignUp = async (e)=>{
        e.preventDefault()
        setLoading(true)

        try{
            const result = await signUpNewUser({email,password})

            console.log("THE RESULT IS:", result)

            if(result.success === true){
                console.log("Navigation should fire now")
                navigate("/dashboard")
            }else{
                console.log("success was undefined or false")
            }
        }catch(error){
            console.log("Code crashed",error)
        } finally{
            setLoading(false)
        }
    } 


  return (
    <div>
        <form className='max-w-md m-auto pt-24' onSubmit={handleSignUp}>
            <h1 className='font-bold-pb-2'>Sign Up Today</h1>
            <p>
                Already have an account ? <Link to="/signin">Sign In!</Link>
            </p>
            <div className='flex flex-col py-4'>
                <input  className='p-3 mt-6'  type='email' placeholder='Email'
                onChange={(e)=>setEmail(e.target.value)}
                />
                <input className='pt-3 mt-6' type='password' placeholder='Password' 
                onChange={(e)=>setPassword(e.target.value)}
                />
                <button type='submit' disabled={loading} className='mt-6 w-full'>Sign Up
                </button>
                {error && <p className='text-red-500 text-center pt-4'>{error}</p>}
            </div>
        </form>
    </div>
  )
}

export default SignUp
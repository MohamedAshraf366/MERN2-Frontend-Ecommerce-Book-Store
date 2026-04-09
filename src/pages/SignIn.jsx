import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

function SignIn() {
    let {user, setuser} = useContext(AuthContext)
    let navigate = useNavigate()
    let[form, setform] = useState({email:'', password:''})
    let[error, seterror] = useState(null)
    let handleChange = (e)=>{
       setform({...form,[e.target.name]:e.target.value})
    }
    let handleSubmit = (e)=>{
        e.preventDefault()
        seterror(null)
        try{
            let fetchSignIn = async()=>{
                let resp = await fetch('http://localhost:5000/user/signin',{
                    method:'POST',
                    headers:{
                        'Content-Type': 'application/json',
                    },
                    credentials: "include",
                    body:JSON.stringify(form),
                })
                let data = await resp.json()
                
                if(resp.ok){
                    // console.log(data.data.token)
                    localStorage.setItem('token', data.data.token)
                    setuser(data.data.user)
                    let role = data.data.user.role || 'user'
                    let redirect = role === 'admin' ? "/admin": '/'
                    navigate(redirect)
                    setform({email:'', password:''})
                }
                else{
                    seterror(data.data)
                }
            }
            fetchSignIn()
        }   
        catch(error){   
            console.log('The error in signin page:',error.message)
        }
    }
    
  return (
    <section className='w-3/4 md:w-1/2 mx-auto shadow-2xl p-6 rounded-xl mt-30'>
        <p className='text-center text-5xl'>Sign In</p>
        <form className='' onSubmit={handleSubmit}>
            <div className="mb-5">
                <label className="block mb-2 text-sm font-medium text-gray-900 ">Email</label>
                <input type="email" id="email" name='email' value={form.email} onChange={handleChange} autoFocus className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
            </div>

            <div className="mb-5">
                <label className="block mb-2 text-sm font-medium text-gray-900 ">Password</label>
                <input type="password" id="password" name='password' value={form.password} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
            </div>
            {error && <p className="text-red-500 font-bold mt-4">{error}</p>}
            <button type='submit' className='bg-rose-500 text-white px-8 py-2.5 rounded-xl hover:bg-rose-600 hover:rounded-full cursor-pointer'>Sign In</button> 
        </form>
    </section>
  )
}

export default SignIn
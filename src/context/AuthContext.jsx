import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext()
export function AuthProvider({children}){
    let[user, setuser] = useState(undefined)
    let fetchUser = async()=>{
            try{
                let resp = await fetch('http://localhost:5000/user/verifyAdmin',{
                    method:'GET',
                    credentials:'include', // due to use cookies
                })
                let dataUser = await resp.json()
                if(resp.ok){
                    // console.log('The console log to fetch user data', dataUser.data)
                    setuser(dataUser.data) // to get all data in backend id, role, email, username
                }
                else{
                    console.log('data f user in AuthProvider is', dataUser.data)
                    setuser(null)
                }
            }
            catch(error){
                console.log('The error in AuthProvider is', error.message)
            }
        }  
        useEffect(()=>{ 
        fetchUser()
        },[])
        
        let signin = async(credentials)=>{
            try{
                let resp = await fetch('http://localhost:5000/user/signin', {
                method:'POST',
                headers:{
                     'Content-Type': 'application/json',
                },
                credentials:'include',
                body:JSON.stringify(credentials)
            })
            let dataSignin =await resp.json()
            if(resp.ok){
                    setuser(dataSignin.data) 
                    return {status:true,  data:dataSignin.data}
                }
                else{
                    console.log('data f user in AuthProvider >> sgnin is', dataSignin.data)
                    
                }
            }
            catch(error){
                console.log('The error in AuthProvider >> sgnin is', error.message)
            }
        }

        let register = async(userData)=>{ // userData
            try{
                let resp = await fetch('http://localhost:5000/user/register', {
                method:'POST',
                headers:{
                     'Content-Type': 'application/json',
                },
                credentials:'include',
                body:JSON.stringify(userData)
            })
            let dataRegister = await resp.json()
            if(resp.ok){
                    setuser(dataRegister.data) 
                    return {success:true,  data:dataRegister.data}
                }
                else{
                    console.log('data f user in AuthProvider is', dataRegister.data)
                    
                }
            }
            catch(error){
                console.log('The error in AuthProvider >> Login is', error.message)
            }
        }

        let logout = async()=>{ 
            try{
                let resp = await fetch('http://localhost:5000/user/logout', {
                method:'DELETE',
                credentials:'include',
            })
            let dataDelete = await resp.json()
            if(resp.ok){
                    setuser(null) 
                    return {success:true, data:dataDelete.data}
                }
                else{
                    console.log('data f user in AuthProvider is', dataDelete.data) 
                }
            }
            catch(error){
                console.log('The error in AuthProvider >> Login is', error.message)
            }
        }
        
        let value={
            user,setuser, logout, signin, register,
            isAuthenticated:!!user,
            isAdmin: user?.role === 'admin',
            refreshAuth:fetchUser

        }
    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
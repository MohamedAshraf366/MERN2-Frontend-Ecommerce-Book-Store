import { createContext, useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";


let CartContext = createContext()
export function CartProvider({children}){
    let[cart, setcart] = useState(null)
    useEffect(()=>{
        let fetchCart = async()=>{
            try{
                let resp = await fetch('http://localhost:5000/cart',{
                credentials:'include'
                })
                let data = await resp.json()
                if(resp.ok){
                    setcart(data.data)
                    // console.log("fetch cart > Add to book success:", data);
                }
                else{
                    console.log(data.data)
                    console.log("fetch cart > Add to book failed:", data);
                }
            }
            catch(error){
                console.log('The error in cartContext', error.message)
            }
        }
        fetchCart()
    },[])

    //to addtocart
    let addToCart = async (bookId) => {
  try {
    let resp = await fetch('http://localhost:5000/cart/addToCart', {
      method: "POST",
      headers: {
        'Content-type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({ bookId }),
    });

    let data = await resp.json();

    if (resp.ok) {
      setcart(data.data); // ✅ cart موجود جوا data
      alert('Book added');
    } else {
      console.log("Add to book failed:", data);
    }
  } catch (error) {
    console.log('The error in cartContext', error.message);
  }
}

    
    //to update cart
    let updateCart = async(bookId, quantity)=>{
        try{
            let resp = await fetch('http://localhost:5000/cart/update',{
            method:"PATCH",
            headers:{
                'Content-type':'application/json'
            },
            credentials:'include',
            body:JSON.stringify({bookId, quantity}),
            })
            let data = await resp.json()
            if(resp.ok){
                setcart(data.data)
                // console.log('update',data.data)
            }
            else{
                console.log(data.data)
            }
        }
        catch(error){
                console.log('The error in cartContext', error.message)
            }        
    }

    //Remove from cart
    let removeFromCart = async(bookId)=>{
        try{
            let resp = await fetch(`http://localhost:5000/cart/remove/${bookId}`,{
            method:"DELETE",
            credentials:'include',
            })
            let data = await resp.json()
            if(resp.ok){
                setcart(data.data)
            }
            else{
                console.log(data.data)
            }
        }
        catch(error){
                console.log('The error in cartContext', error.message)
            }        
    }
    return(
        <CartContext.Provider value={{cart, addToCart, updateCart, removeFromCart}}>
            {children}
        </CartContext.Provider>
    )
    

}

export const useCart = ()=>useContext(CartContext)
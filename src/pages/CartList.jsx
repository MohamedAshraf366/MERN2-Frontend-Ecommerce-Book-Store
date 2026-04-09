import React from 'react'
import { useCart } from '../context/CartContext'
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { FaTrashAlt } from "react-icons/fa";

function CartList() {
  let{cart, updateCart, removeFromCart} = useCart()
  let cartItems = cart?.items ||[]
  let totalPrice = cartItems?.reduce((acc, item) => acc + (item.book.price * item.quantity), 0).toFixed(2)
  if(!cart || cartItems.length === 0 ){
    return (
      <section className='bg-rose-400 mt-32 p-10 text-center text-3xl font-semibold'>
        Your cart is empty 🛒
      </section>
    )

  }
  return (
    <section className='mt-32 w-3/4 mx-auto grid grid-cols-12 gap-6 mb-20'>
      <p className='col-span-12 text-center text-6xl mb-8'>
            <span className=' border-b-rose-500 border-b-4'>My Cart</span>
        </p>
      {cartItems.map((item)=>(
         <div key={item._id} className="col-span-12 md:col-span-4 relative rounded-xl shadow-xl overflow-hidden transition-transform duration-200 ease-out bg-white">
            <img src={`http://localhost:5000/uploads/book/${item?.book?.image}`}
                alt={item.book.title} className="w-full h-52 object-fill" />
              <div className='p-2'>
                <p className="mt-3 px-4 mb-1 capitalize text-2xl font-semibold text-gray-800">
                    {item.book.title}
                </p>
                <p className="line-clamp-1 text-sm px-4 pb-1 text-gray-600 w-5/6">
                    {item.book.description}
                </p>
                <p className="text-sm px-4 pb-1 text-gray-600 w-5/6">
                    {item.book.author}
                </p>
                <p className="text-sm px-4 pb-1 text-gray-600 w-5/6">
                    Price:<span className='text-rose-500'> {item.book.price} $</span>
                </p>
                <p className="text-2ء1 px-4 pb-1 text-gray-600 w-5/6 ">
                    {item.book.category.name}
                </p>
                  <div className='flex flex-row justify-evenly '>
                    <p className='flex flex-row justify-evenly text-2xl gap-4'>
                    <button className='cursor-pointer text-red-500 disabled:text-gray-400'  disabled={item.quantity <=1} onClick={()=>updateCart(item.book._id, item.quantity -1)}><FaMinus /></button>
                    <span>{item.quantity }</span>
                    <button className='cursor-pointer text-green-500 disabled:text-gray-400'  onClick={()=>updateCart(item.book._id, item.quantity +1)}><FaPlus /></button>
                  </p>
                  <p onClick={()=>removeFromCart(item.book._id)} className='cursor-pointer text-red-500 text-3xl'><FaTrashAlt /></p>
                  </div>
            </div> 
            
        </div>
      ))}
      <p className='col-span-12 text-4xl text-center mt-10'>Total Price: <span className='text-rose-500'>{totalPrice || 0} $</span> </p>
    </section>
  )
}

export default CartList
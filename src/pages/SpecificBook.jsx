import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function SpecificBook() {
  let {id} = useParams()
  let[book, setbook] = useState([])
  let{addToCart, updateCart} = useCart()
  useEffect(()=>{
    let fetchBook = async()=>{
      let resp = await fetch(`http://localhost:5000/book/allBook/${id}`)
      let data = await resp.json()
      if(resp.ok){
        setbook(data.data)
        console.log(data.data)
      }
      
    }
    fetchBook()
  },[id])
  
      
  return (
    <section className='w-3/4 mx-auto'>
      <div className=' text-rose-500 text-7xl text-center'>{book.title}</div>
      <div className='grid grid-cols-12 md:grid-cols-6 mt-10 gap-6'>
        <div className='col-span-12 md:col-span-2'>
          <img src={`http://localhost:5000/uploads/book/${book.image}`} className='h-[60vh]' />
        </div>
        <div className='col-span-12 md:col-span-4 leading-12 text-2xl'>
          <p className='text-3xl font-extrabold'>{book.title}</p>
          <p>{book.author}</p>
          <p>{book.description}</p>
          <p> Price: {book.price} $</p>
          <p className={`${book?.stock > 0 ?'text-green-500': "text-red-500 "} `}>
            {book.stock>0 ? `Available in stock :  ${book.stock}` : 'Out of stock' }</p>
          <p>{book?.category?.name}</p>
          <button  onClick={()=>{
              addToCart(book._id)
              setbook(prev => ({...prev, stock: prev.stock > 0 ? prev.stock - 1 : 0}))
            }}
            disabled={book.stock === 0}
            className= {`${book.stock === 0 ?"bg-gray-500":"bg-rose-500 cursor-pointer  hover:bg-rose-600 hover:rounded-full"}  text-white px-8 py-2.5 rounded-2xl`}>
            {book.stock === 0 ? "Out of Stock" : "Add to cart"}
        </button>  
          
        </div>
      </div>
    </section>
  )
}

export default SpecificBook
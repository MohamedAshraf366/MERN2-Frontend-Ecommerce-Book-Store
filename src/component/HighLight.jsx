import React from 'react'
import { FaCartShopping } from "react-icons/fa6";
import { LuBadgeCheck } from "react-icons/lu";
import { MdOutlineSecurity } from "react-icons/md";
import { FaTag } from "react-icons/fa";

function HighLight() {
    let stats=[
        {id:1, icon:<FaCartShopping />, description:'Enjoy fast and free shipping on all your orders with no extra cost'},
        {id:2, icon:<LuBadgeCheck />, description:'Enjoy fast and free shipping on all your orders with no extra cost'},
        {id:3, icon:<FaTag />, description:'Enjoy fast and free shipping on all your orders with no extra cost'},
        {id:4, icon:<MdOutlineSecurity />, description:'Enjoy fast and free shipping on all your orders with no extra cost'},
    ]
  return (
    <section className=' bg-gray-100 p-8'>
        <div className='w-3/4 mx-auto flex flex-col md:flex-row items-center justify-center gap-4'>
            {stats.map((stat)=>(
                <div key={stat.id} className='text-center p-4 flex flex-col items-center border-2 border-rose-400 rounded-xl text-rose-500 hover:bg-rose-500 hover:text-white transition-all duration-500 shadow-2xl'>
                    <p className='text-5xl  mb-4'>{stat.icon}</p>
                    <p className='text-black'>{stat.description}</p>
                </div>
            ))}
        </div>




    </section>
  )
}

export default HighLight
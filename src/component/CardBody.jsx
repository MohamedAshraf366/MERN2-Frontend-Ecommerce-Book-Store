import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

function CardBody({book, setbookList, isAdminPage = false}) {
    let {user,isAuthenticated, isAdmin} = useContext(AuthContext)
    let{addToCart} = useCart()
    let handleAdd=async(bookid)=>{
        await addToCart(bookid)
        let resp = await fetch('http://localhost:5000/book/allBook')
            let data = await resp.json()
            // console.log('Featured Product in Home', data.data)
            if(resp.ok){
                setbookList(data.data)   
            }
    }
    const [tilt, setTilt] = React.useState({ x: 0, y: 0 });

    // Adjust the threshold value to control the tilt effect
    const threshold = 12;

    const handleMove = (e) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        setTilt({ x: y * -threshold, y: x * threshold });
    };
  return (
    <>
        <Link to={isAdminPage ?(`/admin/updateBook/${book._id}`):(`/allBook/${book._id}`)} 
         key={book._id} className="relative rounded-xl shadow-xl overflow-hidden transition-transform duration-200 ease-out max-w-80 bg-white"
                        onMouseMove={handleMove}
                        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                        style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
                        <img src={`http://localhost:5000/uploads/book/${book.image}`}
                            alt={book.title} className="w-full h-52 object-fill" />
                         <div className='p-2'>
                            <p className="mt-3 px-4 mb-1 capitalize text-2xl font-semibold text-gray-800">
                                {book.title}
                            </p>
                            <p className="line-clamp-1 text-sm px-4 pb-1 text-gray-600 w-5/6">
                                {book.description}
                            </p>
                            <p className="text-sm px-4 pb-1 text-gray-600 w-5/6">
                                {book.author}
                            </p>
                            <p className="text-sm px-4 pb-1 text-gray-600 w-5/6">
                                Price:<span className='text-rose-500'> {book.price} $</span>
                            </p>
                            <p className="text-sm px-4 pb-1 text-gray-600 w-5/6">
                                Stock: <span className='text-rose-500'> {book.stock} </span>
                            </p>
                            <p className="text-sm px-4 pb-1 text-gray-600 w-5/6">
                                {book.category.name}
                            </p>
                            <div className='flex mb-4 justify-center'>
                            <button onClick={()=>{handleAdd(book._id); 
                                setbookList(prev => prev.map(b=>b._id === book._id ? {...b, stock:b.stock-1}:b))}
                            } 
                            disabled={book.stock === 0}
                            className= {`${book.stock === 0 ?"bg-gray-500":"bg-rose-500 cursor-pointer  hover:bg-rose-600 hover:rounded-full"}  text-white px-8 py-2.5 rounded-2xl`}>
                                {book.stock === 0 ? "Out of Stock" : "Add to cart"}
                            </button>   
                            </div>  
                        </div> 
                        
                        

                    </Link>
    </>
  )
}

export default CardBody
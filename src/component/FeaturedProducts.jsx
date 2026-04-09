import React, { useEffect, useState } from 'react'
import {Link} from 'react-router-dom'
import CardBody from './CardBody'
function FeaturedProducts() {
    let[bookList, setbookList] = useState([])
    useEffect(()=>{
        let fetchBookList = async()=>{
            let resp = await fetch('http://localhost:5000/book/allBook')
            let data = await resp.json()
            // console.log('Featured Product in Home', data.data)
            if(resp.ok){
                setbookList(data.data)
                
            }
            else{
                // console.log('Featured Product in Home', data.data)
            }
            
        }   
        fetchBookList()
    },[])
    let featuredBooks = bookList.filter(book => book.isFeatured === true)
    
  return (
    <section className='mt-20'>
        <p className='text-center text-6xl mb-8'>
            <span className=' border-b-rose-500 border-b-4'>Featured Books</span>
        </p>
        <div className='grid grid-cols-1 md:grid-cols-3 w-3/4 mx-auto gap-4'>
            {featuredBooks.length > 0 ?(<>
                {featuredBooks?.map((book)=>(
                    <CardBody book={book} setbookList={setbookList} key={book._id} />
                ))}
            </>):(<>
            <div className='col-span-12'>
                <p className='text-center text-5xl'>No Featured Books</p>
                </div>
                </>
            )}
        </div>
    </section>
  )
}

export default FeaturedProducts
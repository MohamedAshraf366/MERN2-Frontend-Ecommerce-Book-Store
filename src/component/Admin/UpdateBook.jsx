import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function UpdateBook() {
    let navigate = useNavigate()
    let {id} = useParams()
    let[error, seterror] = useState(null)
    let[category, setcategory] = useState([])
    let[previewImage, setpreviewImage] = useState(null)
    let[book, setbook] = useState({
        title:'',author:'', description:'',price:'', stock:'',isFeatured:false,isOnScale:false,
        discountPercent:'',image:null, category:''
      })
    useEffect(()=>{
        let fetchBook = async()=>{
            try{
                let resp = await fetch(`http://localhost:5000/book/allBook/${id}`)
                let data = await resp.json()
                if(resp.ok){
                    setbook(data.data)
                    // console.log(data.data)
                }
            }
            catch(error){
                console.log('The error in updated page is:', error.message)
            }
        }
        fetchBook()
    },[id])

    let updatedBook = async()=>{
        try{
            let resp = await fetch(`http://localhost:5000/book/updateBook/${id}`,{
                method:'PATCH',
                headers:{'Content-Type': 'application/json'},
                // body:JSON.stringify(book)
                 body:formData,
            })
            let data = await resp.json()
            if(resp.ok){
                alert('data updated suucefully')
            }
            else{
                console.log('The error in update', data.data)
            }
        }
        catch(error){
            console.log('The error in updated page is:', error.message)
        }
    }
    // to fetch category
      useEffect(()=>{
        let fetchCategory = async()=>{
            let resp = await fetch(`http://localhost:5000/category/allCategory`)
            let data = await resp.json()
            if(resp.ok){
              setcategory(data.data || "Something went wrong1")
            //   console.log(data.data)
            }
            else{
              seterror(data.data || "Something went wrong2")
            }
        }
        fetchCategory()
      },[])
    let handleChange=(e)=>{
    let{name, type, value, files, checked} = e.target
    if(type == 'file'){
      let file = files[0]
      setbook({...book, image:file})
      setpreviewImage(URL.createObjectURL(file))
    }
    else if(type == 'checkbox'){
      setbook({...book, [name]:checked})
    }
    else{
      setbook({...book, [name]:value})
    }
  }
    let handleUpdate = async()=>{
        try{
            let resp = await fetch(`http://localhost:5000/book/updateBook/${id}`,{
            method:'PATCH',
            headers:{'Content-Type': 'application/json'},
            credentials: 'include',
            body:JSON.stringify(book),
            }) 
            let data = await resp.json()
            if(resp.ok){
                setbook(data.data)
                alert('Book updated succefully')
            }
        }
        catch(error){
            console.log('The error in update book:',error.message)
        }
       
    }
    let handleDelete = async()=>{
    try{
        let resp = await fetch(`http://localhost:5000/book/deleteBook/${id}`,{
            method:'DELETE',
            credentials: 'include'
        })
        let data = await resp.json()
        console.log("Response status:", resp.status)
        console.log("Response data:", data)
        if(resp.ok){
            alert('data deleted suucefully')
            navigate('/')
        } else {
            console.log('the error in delete book', data.data)
        }
    }
    catch(error){
        console.log('the error in delete book', error)
    }
}

  return (
    <section className='mx-auto w-3/4  flex flex-col items-center'>
        <form className="grid grid-cols-12 md:grid-cols-6 gap-6  w-full"  encType='multipart/form-data'>
        
        
                <div className="col-span-12 md:col-span-4 ">
                  <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-gray-900 ">Book Title</label>
                    <input type="text" id="title" name='title' value={book?.title ||''} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"  />
                  </div>
        
                  <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-gray-900 ">Book Author</label>
                    <input type="text" id="author" name='author' value={book?.author ||''} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"  />
                  </div>
        
                  <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-gray-900 ">Book Description</label>
                    <textarea type="txet" id="description" name='description' value={book?.description ||''} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" ></textarea>
                  </div>
        
                  <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-gray-900 ">Book Price</label>
                    <input type="number" id="price" name='price' value={book?.price ||''} step={0.1} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"  />
                  </div>
        
                  <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-gray-900 ">Remaining Stock in storage</label>
                    <input type="number" id="stock" name='stock' value={book?.stock ||''} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"  />
                  </div>
        
                  <div className="mb-5">
                    <label className="block mb-2 text-sm font-medium text-gray-900 ">Discount</label>
                    <input type="number" id="discountPercent" name='discountPercent' value={book?.discountPercent ||''} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"  />
                  </div>
        
                  <div className="flex items-start mb-5">
                    <div className="flex items-center h-5">
                      <input  type="checkbox"id="isFeatured" name='isFeatured' checked={!!book?.isFeatured} onChange={handleChange}  className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-500 focus:ring-3 focus:ring-blue-300" />
                      <label className="ms-2 text-sm font-medium text-gray-900">Featured</label>
                    </div>
                    <div className="flex items-center h-5 ms-10">
                      <input  type="checkbox"id="isOnScale" name='isOnScale' checked={!!book?.isOnScale} onChange={handleChange}  className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-500 focus:ring-3 focus:ring-blue-300" />
                      <label className="ms-2 text-sm font-medium text-gray-900">On Sale</label>
                    </div>
                  </div>
        
                  <div className="mb-5 w-full">
                      <label htmlFor="category" className="block mb-2 text-sm font-medium text-gray-900">Category</label>
                      <select name='category' value={book?.category?._id || book?.category} onChange={handleChange} id="category" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block w-full p-2.5" placeholder="Type of Menu Food" >
                          <option  disabled value=''>Choose Your Category</option>
                          
                              {category.map((cat)=>(
                                  <option key={cat._id} value={cat._id ||''}>{cat.name}</option>
                              ))}
                      </select>                
                  </div>
                  {error && <p className="text-red-500 font-bold mt-4">{error}</p>}
                  <div className=' flex justify-between'>
                    <button  type="button"  onClick={handleUpdate} className='bg-gray-500 text-white px-8 py-2.5 rounded-xl hover:bg-gray-600 hover:rounded-full cursor-pointer'>Update Book</button> 
                    <button  type="button"  onClick={handleDelete} className='bg-red-500 text-white px-8 py-2.5 rounded-xl hover:bg-red-600 hover:rounded-full cursor-pointer'>Delete Book</button> 
                  </div>
                </div>
              </form>
    </section>
  )
}

export default UpdateBook
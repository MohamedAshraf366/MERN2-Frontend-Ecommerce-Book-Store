import React, { useEffect, useState } from 'react'
import logo from '../../assets/book.jpg'
import toast from 'react-hot-toast'
function CreateBook() {
  let[form, setform] = useState({
    title:'',author:'', description:'',price:'', stock:'',isFeatured:false,isOnScale:false,
    discountPercent:'',image:null, category:''
  })
  let[category, setcategory] = useState([])
  let[previewImage, setpreviewImage] = useState(null)
  let[error, seterror] = useState(null)
  let handleChange=(e)=>{
    let{name, type, value, files, checked} = e.target
    if(type == 'file'){
      let file = files[0]
      setform({...form, image:file})
      setpreviewImage(URL.createObjectURL(file))
    }
    else if(type == 'checkbox'){
      setform({...form, [name]:checked})
    }
    else{
      setform({...form, [name]:value})
    }
  }
  let handleSubmit = async(e)=>{
    e.preventDefault()
    seterror(null)
    let formData = new FormData()
    formData.append('title', form.title)
    formData.append('author', form.author)
    formData.append('description', form.description)
    formData.append('price', String(form.price))
    formData.append('stock', String(form.stock))
    formData.append('isFeatured', String(form.isFeatured))
    formData.append('isOnScale', String(form.isOnScale))
    formData.append('discountPercent', form.discountPercent)
    if(form.category) {formData.append('category', form.category)}
    if(form.image) {formData.append('image', form.image)}
    let token = localStorage.getItem('token')
    try{
      let resp = await fetch('http://localhost:5000/book/createBook', 
                {
                method:'POST',
                headers:{
                        'Authorization': `Bearer ${token}`
                    },
                    body:formData,//send data inside form as JSON String
                }
            )
            let data = await resp.json()
            if(resp.ok){
              toast.success('Book added succefully')
              console.log("TOKEN1 =>", token)

              console.log(data.data)
              console.log("CREATE BOOK RESPONSE1 =>", data)
              setform({ title:'',author:'', description:'',price:'', stock:'',isFeatured:false,isOnScale:false,
                discountPercent:'',image:null, category:''})
              setpreviewImage(null)
            }
            else{
          seterror(data.data)
          console.log(data.data)
          console.log("CREATE BOOK RESPONSE2 =>", data)
          console.log("TOKEN2 =>", token)

        }
    }
    catch(error){
      console.log(`message error in create Book is: ${error.message}`)
      console.log("CREATE BOOK RESPONSE3 =>", data)
      console.log("TOKEN3 =>", token)

    }
  }
  // to fetch category
  useEffect(()=>{
    let fetchCategory = async()=>{
        let resp = await fetch(`http://localhost:5000/category/allCategory`)
        let data = await resp.json()
        if(resp.ok){
          setcategory(data.data || "Something went wrong1")
          console.log(data.data)
        }
        else{
          seterror(data.data || "Something went wrong2")
        }
    }
    fetchCategory()
  },[])
  return (
    <section className=' w-3/4 mx-auto'>
      <p className='text-center text-6xl mb-8'>
          <span className=' border-b-rose-500 border-b-4'>Create New Book</span>
      </p>
      <form className="grid grid-cols-12 md:grid-cols-6 gap-6"  encType='multipart/form-data' onSubmit={handleSubmit}>
{/* //////////////////////////////////For image /////////////////////////////// */}
        <div className="col-span-12 md:col-span-2 h-full flex flex-col items-center justify-start mt- gap-3">
          <img src={previewImage || logo} className='h-52 w-full object-center' />
          <input type='file' accept="image/*" id='imageUpload' className='hidden' onChange={handleChange} />
          <button type='button' onClick={()=>document.getElementById('imageUpload').click()}
          className='bg-rose-500 text-white px-8 py-2.5 rounded-xl hover:bg-rose-600 hover:rounded-full cursor-pointer'>Upload image</button>
        </div>


{/* //////////////////////////////////For form to create book /////////////////////////////// */}
        <div className="col-span-12 md:col-span-4 ">
          <div className="mb-5">
            <label className="block mb-2 text-sm font-medium text-gray-900 ">Book Title</label>
            <input type="text" id="title" name='title' value={form.title} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
          </div>

          <div className="mb-5">
            <label className="block mb-2 text-sm font-medium text-gray-900 ">Book Author</label>
            <input type="text" id="author" name='author' value={form.author} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
          </div>

          <div className="mb-5">
            <label className="block mb-2 text-sm font-medium text-gray-900 ">Book Description</label>
            <textarea type="txet" id="description" name='description' value={form.description} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required></textarea>
          </div>

          <div className="mb-5">
            <label className="block mb-2 text-sm font-medium text-gray-900 ">Book Price</label>
            <input type="number" id="price" name='price' value={form.price} step={0.1} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
          </div>

          <div className="mb-5">
            <label className="block mb-2 text-sm font-medium text-gray-900 ">Remaining Stock in storage</label>
            <input type="number" id="stock" name='stock' value={form.stock} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
          </div>

          <div className="mb-5">
            <label className="block mb-2 text-sm font-medium text-gray-900 ">Discount</label>
            <input type="number" id="discountPercent" name='discountPercent' value={form.discountPercent} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
          </div>

          <div className="flex items-start mb-5">
            <div className="flex items-center h-5">
              <input  type="checkbox"id="isFeatured" name='isFeatured' checked={form.isFeatured} onChange={handleChange}  className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-500 focus:ring-3 focus:ring-blue-300" />
              <label className="ms-2 text-sm font-medium text-gray-900">Featured</label>
            </div>
            <div className="flex items-center h-5 ms-10">
              <input  type="checkbox"id="isOnScale" name='isOnScale' checked={form.isOnScale} onChange={handleChange}  className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-500 focus:ring-3 focus:ring-blue-300" />
              <label className="ms-2 text-sm font-medium text-gray-900">On Sale</label>
            </div>
          </div>

          <div className="mb-5 w-full">
              <label htmlFor="category" className="block mb-2 text-sm font-medium text-gray-900">Category</label>
              <select name='category' value={form.category} onChange={handleChange} id="category" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block w-full p-2.5" placeholder="Type of Menu Food" required>
                  <option  disabled value=''>Choose Your Category</option>
                  
                      {category.map((cat)=>(
                          <option key={cat._id} value={cat._id}>{cat.name}</option>
                      ))}
              </select>                
          </div>
          {error && <p className="text-red-500 font-bold mt-4">{error}</p>}
          <button type='submit' className='bg-rose-500 text-white px-8 py-2.5 rounded-xl hover:bg-rose-600 hover:rounded-full cursor-pointer'>Create New Book</button> 
        </div>
      </form>

    </section>
  )
}

export default CreateBook
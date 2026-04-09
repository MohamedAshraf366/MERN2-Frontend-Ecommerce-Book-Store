import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import 'flowbite';
import { Toaster } from 'react-hot-toast';
import Swal from 'sweetalert2'
import Header from './component/Header';
import Home from './pages/Home'
import NotFound from './pages/NotFound';
import CreateBook from './component/Admin/CreateBook';
import AdminLayout from './component/Admin/AdminLayout';
import AllBooks from './component/Admin/AllBooks';
import SignIn from './pages/SignIn';
import Register from './pages/Register';
import { AdminRoute } from './context/RouteProtect';
import CartList from './pages/cartList';
import Footer from './component/Footer';
import SpecificBook from './pages/SpecificBook';
import UpdateBook from './component/Admin/UpdateBook';
import About from './pages/About';

function App() {

  return (
    <>
    <div><Toaster/></div>
      <BrowserRouter>
      <Header />
        <div className='mt-32 mb-20'>
          <Routes >
            <Route path='/' element={<Home />} />
            <Route path='/signin' element={<SignIn />} />
            <Route path='/register' element={<Register />} />
            <Route path="/admin" element={<AdminRoute><AdminLayout /> </AdminRoute>}>
              {/* ده الـ default لما تفتح /admin */}
                <Route index element={<AllBooks />} />
                <Route path="createBook" element={<AdminRoute><CreateBook /> </AdminRoute>} />
                <Route path="allBook" element={<AdminRoute><AllBooks /> </AdminRoute>} />
                <Route path="updateBook/:id" element={<AdminRoute><UpdateBook /> </AdminRoute>} />
            </Route>
            <Route path="allBook" element={<AllBooks />} />
            <Route path='/cartList' element={<CartList />} />
            <Route path='/allBook/:id' element={<SpecificBook />} />
            <Route path='/about' element={<About />} />
            <Route path='*' element={<NotFound />} />

            
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App

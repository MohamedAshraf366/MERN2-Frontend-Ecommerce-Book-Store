import React, { useContext, useState } from 'react'
import logo from '../assets/book.jpg'
import {Link, useNavigate} from 'react-router-dom'
import Swal from 'sweetalert2'
import { AuthContext } from '../context/AuthContext';
import { FaCartShopping } from "react-icons/fa6";
import { useCart } from '../context/CartContext';

function Header() {
   const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'All Books', path: '/allBook' },
        { name: 'About', path: '/about' },
    ];

    let{cart} = useCart()
    let {user,  logout, signin, register,isAuthenticated, isAdmin} = useContext(AuthContext)
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    let navigate = useNavigate()
    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
          window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    

    return (
        <>
            <nav className={`fixed top-0 left-0 bg-white w-full flex items-center justify-between px-4 md:px-10 lg:px-10 xl:px-10 transition-all duration-500 z-50 ${isScrolled ? "bg-white/80 shadow-md text-gray-700 backdrop-blur-lg py-3 md:py-4" : "py-4 md:py-6"}`}>

                {/* Logo */}
                <Link to={'/'} className="flex items-center gap-2 justify-center">
                    <img src={logo} className='w-1/6 rounded-2xl' />
                    <p className='text-3xl font-extrabold text-rose-500'>Book Store</p>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-4 lg:gap-8">
                    {navLinks.map((link, i) => (
                        <a key={i} href={link.path} className={`group flex flex-col gap-0.5 ${isScrolled ? "text-gray-700" : "text-gray-950"}`}>
                            {link.name}
                            <div className={`${isScrolled ? "bg-gray-700" : "bg-white"} h-0.5 w-0 group-hover:w-full transition-all duration-300`} />
                        </a>
                    ))}
                    
                </div>

                {/* Desktop Right */}
                <div className="hidden md:flex items-center gap-4">
                    {isAuthenticated ? (
                            <>
                                <span className="text-rose-500">Welcome {user?.name}</span>
                                <Link to={'/cartList'} className="cursor-pointer relative inline-flex items-center p-3 text-sm font-medium text-center text-white rounded-lg focus:ring-4 focus:outline-none">
                                    <FaCartShopping className='text-rose-500 text-3xl' />
                                    <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-rose-400 border-2 border-white rounded-full top-4 start-8 md:top-4 md:start-9 ">
                                        {cart?.items?.length || 0}
                                    </div>
                                </Link>
                                {isAdmin &&(
                                <Link to={'/admin'} className="bg-rose-500 text-white px-4 py-2.5 rounded-2xl hover:bg-rose-600 hover:rounded-full">
                                Admin Dashbord
                                </Link>
                                )}
                                
                                <button 
                                onClick={async () => {
                                    await logout();
                                    navigate('/signin');
                                }}
                                
                                className="cursor-pointer bg-rose-500 text-white px-8 py-2.5 rounded-2xl hover:bg-rose-600 hover:rounded-full"
                                >
                                Logout
                                </button>
                            </>
                            ) : (
                            <>
                                <Link to={'/signin'} className="bg-rose-500 text-white px-8 py-2.5 rounded-2xl hover:bg-rose-600 hover:rounded-full">
                                Login
                                </Link>
                                <Link to={'/register'} className="bg-rose-500 text-white px-8 py-2.5 rounded-2xl hover:bg-rose-600 hover:rounded-full">
                                Register
                                </Link>
                            </>
                            )}
                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center gap-3 md:hidden">
                    <svg onClick={() => setIsMenuOpen(!isMenuOpen)} className={`h-6 w-6 cursor-pointer ${isScrolled ? "invert" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <line x1="4" y1="6" x2="20" y2="6" />
                        <line x1="4" y1="12" x2="20" y2="12" />
                        <line x1="4" y1="18" x2="20" y2="18" />
                    </svg>
                </div>

                {/* Mobile Menu */}
                <div className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
                    <button className="absolute top-4 right-4" onClick={() => setIsMenuOpen(false)}>
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>

                    

                    {isAuthenticated ? (
                            <>
                                <span className="text-rose-500">Welcome {user?.name}</span>
                                {navLinks.map((link, i) => (
                                    <a key={i} href={link.path} onClick={() => setIsMenuOpen(false)}>
                                        {link.name}
                                    </a>
                                ))}
                                <a href={'/cartList'} className="cursor-pointer relative inline-flex items-center p-3 text-sm font-medium text-center text-white rounded-lg focus:ring-4 focus:outline-none">
                                    <FaCartShopping className='text-rose-500 text-3xl' />
                                    <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-rose-400 border-2 border-white rounded-full top-4 start-8 md:top-4 md:start-9 ">
                                        {cart?.items?.length || 0}
                                    </div>
                                </a>
                                {isAdmin &&(
                                <Link to={'/admin'} className="bg-rose-500 text-white px-8 py-2.5 rounded-2xl hover:bg-rose-600 hover:rounded-full">
                                Admin Dashbord
                                </Link>
                                )}
                                
                                <button 
                                onClick={async () => {
                                    await logout();
                                    navigate('/signin');
                                }}
                                
                                className="cursor-pointer bg-rose-500 text-white px-8 py-2.5 rounded-2xl hover:bg-rose-600 hover:rounded-full"
                                >
                                Logout
                                </button>
                            </>
                            ) : (
                            <>
                            {navLinks.map((link, i) => (
                        <a key={i} href={link.path} onClick={() => setIsMenuOpen(false)}>
                            {link.name}
                        </a>
                    ))}
                                <Link to={'/signin'} className="bg-rose-500 text-white px-8 py-2.5 rounded-2xl hover:bg-rose-600 hover:rounded-full">
                                Login
                                </Link>
                                <Link to={'/register'} className="bg-rose-500 text-white px-8 py-2.5 rounded-2xl hover:bg-rose-600 hover:rounded-full">
                                Register
                                </Link>
                            </>
                            )}
                </div>
            </nav>
        </>
    );
}

export default Header

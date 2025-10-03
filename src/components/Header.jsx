import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Logo from "../assets/logo.png"
import { GoStarFill } from 'react-icons/go';
import { IoMdMailUnread } from 'react-icons/io';
import { ImCross } from "react-icons/im";
import { HiMiniBars3BottomLeft } from 'react-icons/hi2';
import { BiSolidPhoneCall, BiSolidTagAlt } from 'react-icons/bi';
import { MdKeyboardArrowLeft, MdTimelapse } from 'react-icons/md';
import { FaHeart, FaPlus, FaRegUserCircle, FaShoppingCart, FaUser } from "react-icons/fa";
import { FaFacebook, FaInstagram, FaUserPlus, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import ScrollListings from './ScrollListings';
import { DASHBOARD_URL } from '../utils/config';
import { useDispatch, useSelector } from 'react-redux';
import { get_listings } from '../store/reducers/home.reducers';
import { get_cart_products, get_wishlist_products } from '../store/reducers/cart.reducer';

const Header = () => {

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { userInfo } = useSelector(state => state.auth)
    const [currentTime, setCurrentTime] = useState(new Date());
    const headerRef = useRef(null);
    const [showSticky, setShowSticky] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate()
    const { cart_product_count, wishlist_count } = useSelector(state => state.cart)
    const { featured_listings } = useSelector(state => state.home)

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    }

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    useEffect(() => {
        dispatch(get_listings())
    }, [dispatch])

    const redirect_cart_page = () => {
        if (userInfo) {
            navigate(`/cart`)
        } else {
            navigate(`/login`)
        }
    }

    useEffect(() => {
        if (userInfo) {
            dispatch(get_cart_products(userInfo.id))
            dispatch(get_wishlist_products(userInfo.id))
        }
    }, [userInfo, dispatch])

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formattedTime = currentTime.toLocaleString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
    });

    useEffect(() => {
        const headerElement = headerRef.current;
        const observer = new IntersectionObserver(
            ([entry]) => setShowSticky(!entry.isIntersecting),
            { root: null, threshold: 0 }
        );

        if (headerElement) observer.observe(headerElement);
        return () => {
            if (headerElement) observer.unobserve(headerElement);
        };
    }, []);

    return (
        <div>
            <div className='hidden lg:flex bg-red-500'>
                <div className='lg:w-[85%] w-[95%] mx-auto'>
                    <div className='grid grid-cols-[auto_1fr_auto] w-full items-center h-[70px] text-white '>
                        <div className='flex flex-row items-center justify-start gap-1 mr-4'>
                            <div className='flex flex-row gap-0 items-center text-2xl text-yellow-500'>
                                <span><GoStarFill /></span>
                                <span><GoStarFill /></span>
                                <span><GoStarFill /></span>
                            </div>
                            <div className='flex flex-col items-center uppercase font-semibold italic'>
                                <span>Imports By Wayne</span>
                                <span>Top Weekly selections</span>
                            </div>
                            <div className='flex flex-row gap-0 items-center text-2xl text-yellow-500'>
                                <span><GoStarFill /></span>
                                <span><GoStarFill /></span>
                                <span><GoStarFill /></span>
                            </div>
                        </div>
                        <div className=''>
                            <ScrollListings featured_listings={featured_listings} />
                        </div>
                        <NavLink to={`${DASHBOARD_URL}`} className="flex flex-row items-center gap-2 py-1 px-4 ml-4 bg-slate-50 border-2 text-black rounded-lg shadow-xl uppercase italic font-semibold transition-all hover:bg-transparent hover:text-white hover:border-2"><BiSolidTagAlt size={28} /> Sell Listing</NavLink>
                    </div>
                </div>
            </div>
            <div className='bg-gray-700 hidden lg:flex'>
                <div className='w-[85%] lg:w-[90%] mx-auto'>
                    <div className="w-full h-[50px] text-white px-6 flex items-center justify-between shadow-md">
                        {/* Contact Info */}
                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-2 relative pr-6">
                                <IoMdMailUnread size={18} className="text-yellow-400" />
                                <a
                                    href="mailto:support@wayneautosaleske.com"
                                    className="hover:underline hover:text-yellow-300 transition"
                                >
                                    support@wayneautosaleske.com
                                </a>
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-4 bg-gray-500"></div>
                            </div>
                            <NavLink to='' className='p-2 underline font-medium animate-bounce'>Sell Your Listing</NavLink>
                        </div>

                        {/* Social Icons & Time */}
                        <div className="flex items-center gap-5">
                            {/* WhatsApp */}
                            <a
                                href="https://wa.me/yourNumber"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:scale-110 transition-transform duration-300"
                            >
                                <FaWhatsapp size={20} className="text-green-400 hover:text-green-500" />
                            </a>

                            {/* Facebook */}
                            <a
                                href="https://facebook.com/yourcompany"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:scale-110 transition-transform duration-300"
                            >
                                <FaFacebook size={20} className="text-blue-400 hover:text-blue-500" />
                            </a>

                            {/* Instagram */}
                            <a
                                href="https://instagram.com/yourcompany"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:scale-110 transition-transform duration-300"
                            >
                                <FaInstagram size={20} className="text-pink-400 hover:text-pink-500" />
                            </a>

                            {/* Twitter/X */}
                            <a
                                href="https://twitter.com/yourcompany"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:scale-110 transition-transform duration-300"
                            >
                                <FaXTwitter size={20} className="text-white hover:text-gray-300" />
                            </a>

                            {/* Time Display */}
                            <span className="flex items-center gap-1 text-gray-300 text-sm">
                                <MdTimelapse size={20} className="text-yellow-400" />
                                {formattedTime}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div ref={headerRef} className='bg-gray-900 p-4 mb-0'>
                <div className='w-[95%] mx-auto'>
                    <div className="hidden container mx-auto lg:flex justify-between items-center py-3 text-white">
                        <div className="flex items-center">
                            <img src={Logo} alt="company-logo" className="w-auto xl:h-auto lg:h-10" />
                        </div>

                        <nav className="text-sm flex flex-wrap gap-x-6 uppercase font-medium lg:text-xs xl:text-md">
                            <NavLink to="/" className={({ isActive }) => isActive ? 'text-red-500 underline underline-offset-4' : 'text-gray-300 hover:text-white transition'}>Home</NavLink>
                            <NavLink to="/about" className={({ isActive }) => isActive ? 'text-red-500 underline underline-offset-4' : 'text-gray-300 hover:text-white transition'}>About</NavLink>
                            <NavLink to="/listing" className={({ isActive }) => isActive ? 'text-red-500 underline underline-offset-4' : 'text-gray-300 hover:text-white transition'}>Listing</NavLink>
                            <NavLink to="/updates" className={({ isActive }) => isActive ? 'text-red-500 underline underline-offset-4' : 'text-gray-300 hover:text-white transition'}>Updates</NavLink>
                            <NavLink to="/shop" className={({ isActive }) => isActive ? 'text-red-500 underline underline-offset-4' : 'text-gray-300 hover:text-white transition'}>Shop</NavLink>
                            <NavLink to="/dealer" className={({ isActive }) => isActive ? 'text-red-500 underline underline-offset-4' : 'text-gray-300 hover:text-white transition'}>Dealers</NavLink>
                            <NavLink to="/faq" className={({ isActive }) => isActive ? 'text-red-500 underline underline-offset-4' : 'text-gray-300 hover:text-white transition'}>Faq</NavLink>
                            <NavLink to="/team" className={({ isActive }) => isActive ? 'text-red-500 underline underline-offset-4' : 'text-gray-300 hover:text-white transition'}>Our-Team</NavLink>
                            <NavLink to="/contact" className={({ isActive }) => isActive ? 'text-red-500 underline underline-offset-4' : 'text-gray-300 hover:text-white transition'}>Contact-Us</NavLink>
                        </nav>

                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-6">
                                {/* Favorites */}
                                <div
                                    onClick={() => navigate(userInfo ? '/dashboard/my-wishlist' : '/login')}
                                    className="relative group p-2 rounded-full bg-gray-600 hover:bg-red-600/20 transition hover:scale-125 cursor-pointer animate-[scalePulse_1.5s_ease-in-out_infinite]"
                                    aria-label="Favorites"
                                >
                                    <FaHeart className="text-gray-300 group-hover:text-red-500 text-2xl transition-colors" />
                                    {wishlist_count > 0 && (
                                        <span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-md">
                                            {wishlist_count}
                                        </span>
                                    )}
                                </div>

                                {/* Cart */}
                                <div
                                    onClick={redirect_cart_page}
                                    className="relative group p-2 rounded-full bg-gray-600 hover:bg-yellow-400/20 hover:scale-125 transition cursor-pointer animate-[scalePulse_1.5s_ease-in-out_infinite]"
                                    aria-label="Cart"
                                >
                                    <FaShoppingCart className="text-gray-300 group-hover:text-yellow-400 text-2xl transition-colors" />
                                    {cart_product_count > 0 && (
                                        <span className="absolute -top-1 -right-1 text-xs bg-yellow-400 text-black rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-md">
                                            {cart_product_count}
                                        </span>
                                    )}
                                </div>

                                {/* Profile or Login */}
                                {userInfo ? (
                                    <NavLink
                                        to="/dashboard"
                                        className="relative w-9 h-9 flex items-center justify-center rounded-full bg-red-500 text-white text-sm font-bold uppercase hover:scale-125 hover:shadow-md transition cursor-pointer animate-[scalePulse_1.5s_ease-in-out_infinite]"
                                        title={userInfo?.name}
                                    >
                                        {userInfo?.name?.charAt(0)}
                                        <span className="absolute -top-0 -right-0 text-xs bg-green-500 text-white rounded-full w-3 h-3 flex items-center justify-center font-semibold shadow-md" />
                                    </NavLink>
                                ) : (
                                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-700 hover:bg-gray-600 transition shadow-sm">
                                        <FaUserPlus className="text-yellow-400 text-base" />
                                        <NavLink
                                            to="/login"
                                            className={({ isActive }) =>
                                                isActive
                                                    ? 'text-red-400 font-semibold underline underline-offset-2 text-sm'
                                                    : 'text-gray-200 hover:text-white font-semibold transition text-sm'
                                            }
                                        >
                                            Login
                                        </NavLink>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className='lg:hidden container mx-auto flex justify-between items-center'>
                        <div className="text-white text-2xl cursor-pointer block lg:hidden" onClick={toggleMobileMenu}>
                            {isMobileMenuOpen ? (<MdKeyboardArrowLeft className='text-red-500 font-bold text-4xl' />) : (<HiMiniBars3BottomLeft className='text-red-500 font-bold text-4xl' />)}
                        </div>
                        <div className='flex items-center'>
                            <img src={Logo} alt='company-logo' className='h-8 w-auto' />
                        </div>
                        <div className="flex items-center justify-center">
                            {userInfo ? (
                                <NavLink
                                    to="/dashboard"
                                    className={({ isActive }) =>
                                        isActive
                                            ? 'font-bold uppercase bg-red-500'
                                            : 'font-bold uppercase text-white hover:text-yellow-300 transition'
                                    }
                                >
                                    <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-slate-900 text-lg font-bold uppercase hover:scale-105 transition-transform duration-300">
                                        {userInfo.name.charAt(0)}
                                    </div>
                                </NavLink>
                            ) : (
                                <NavLink
                                    to="/login"
                                    className={({ isActive }) =>
                                        isActive
                                            ? 'text-red-400 font-semibold underline'
                                            : 'text-gray-300 hover:text-white font-semibold transition'
                                    }
                                >
                                    <FaRegUserCircle className="text-white text-4xl hover:text-yellow-300 transition duration-300" />
                                </NavLink>
                            )}
                        </div>
                        <div className={`fixed top-0 left-0 h-full w-7/8 bg-gray-800 text-white transform ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out z-50`}>
                            <div className='bg-slate-700 flex p-3 justify-between items-center'>
                                <div className='flex flex-row items-center justify-center p-2 bg-red-500 rounded-md hover:bg-red-700 gap-2'>
                                    <FaPlus />
                                    <NavLink to="/dashboard/add-listing" className={({ isActive }) => isActive ? 'text-gray-300 font-semibold' : 'text-slate-200 hover:text-white no-underline font-semibold'}> add listing </NavLink>
                                </div>
                                <ImCross onClick={closeMobileMenu} className='text-red-500 text-3xl' />
                            </div>
                            <nav className="flex flex-col space-y-6 p-4 uppercase">
                                <NavLink to="/" className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-300 hover:text-white no-underline font-semibold'} onClick={closeMobileMenu}> Home </NavLink>
                                <NavLink to="/about" className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-300 hover:text-white no-underline font-semibold'} onClick={closeMobileMenu}> About </NavLink>
                                <NavLink to="/listing" className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-300 hover:text-white no-underline font-semibold'} onClick={closeMobileMenu}> Listing </NavLink>
                                <NavLink to="/updates" className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-300 hover:text-white no-underline font-semibold'} onClick={closeMobileMenu}> Updates </NavLink>
                                <NavLink to="/shop" className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-300 hover:text-white no-underline font-semibold'} onClick={closeMobileMenu}> Shop </NavLink>
                                <NavLink to="/dealer" className={({ isActive }) => isActive ? 'text-red-500 underline underline-offset-4' : 'text-gray-300 hover:text-white transition'}>Dealers</NavLink>
                                <NavLink to="/faq" className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-300 hover:text-white no-underline font-semibold'} onClick={closeMobileMenu}> Faq </NavLink>
                                <NavLink to="/team" className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-300 hover:text-white no-underline font-semibold'} onClick={closeMobileMenu}> Our-Team </NavLink>
                                <NavLink to="/contact" className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-300 hover:text-white no-underline font-semibold'} onClick={closeMobileMenu}> contact-us </NavLink>
                            </nav>
                            <div className='flex flex-col gap-3 items-center justify-center mt-3 p-2 bg-slate-600'>
                                <NavLink to='mailto:marwawayne1@gmail.com'>marwawayne1@gmail.com</NavLink>
                                <NavLink to='tel:254799703637'>+254799703637</NavLink>
                                <NavLink to='tel:254738949924'>+254738949924</NavLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header
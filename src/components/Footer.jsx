import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import Logo from '../assets/logo1.png';
import { messageClear, subscribe_newsletter } from '../store/reducers/home.reducers';
import toast from 'react-hot-toast';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { get_cart_and_wishlist_counts } from '../store/reducers/cart.reducer';

const Footer = () => {
    const dispatch = useDispatch();
    const { cart_product_count, wishlist_count } = useSelector(state => state.cart);
    const navigate = useNavigate()
    const { userInfo } = useSelector(state => state.auth)
    const { loading, successMessage, errorMessage } = useSelector((state) => state.home);
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (userInfo) {
            dispatch(get_cart_and_wishlist_counts({ userId: userInfo.id }));
        }
    }, [userInfo, dispatch]);

    const handleChange = (e) => {
        setEmail(e.target.value);
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email.trim()) return toast.error('Please enter your email');
        dispatch(subscribe_newsletter({ email }));
    };

    useEffect(() => {
        if (successMessage) {
            toast.success(successMessage);
            setEmail(''); // clear input
            dispatch(messageClear());
        }

        if (errorMessage) {
            toast.error(errorMessage);
            dispatch(messageClear());
        }
    }, [successMessage, errorMessage, dispatch]);

    return (
        <div className='bg-[#d0d2d6]'>
            <div className='bg-[#fcfdff]'>
                <div className="max-w-6xl mx-auto py-10 px-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:space-x-6">
                    <h2 className="text-2xl font-bold text-gray-900">Newsletter</h2>

                    {/* FORM STARTS */}
                    <form onSubmit={handleSubmit} className="flex items-center space-x-2 flex-1 max-w-xl">
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={handleChange}
                            placeholder="Your email address"
                            className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            required
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-red-500 border-2 border-transparent min-w-fit text-white font-semibold px-6 py-2 rounded-md hover:cursor-pointer transition-all duration-300 ease-in-out hover:bg-white hover:text-red-500 hover:border-red-500 hover:scale-105 hover:shadow-md uppercase"
                        >
                            {loading ? 'Sending...' : 'Sign up'}
                        </button>
                    </form>
                    {/* FORM ENDS */}

                    <p className="text-sm text-gray-700 max-w-xs text-right order-3 md:order-none">
                        Subscribe to our newsletter and stay updated with our new updates and offers
                    </p>
                </div>
            </div>

            <div className='flex flex-col items-center py-6 bg-slate-100 text-center'>
                <img src={Logo} alt='company_logo' />
                <div className='flex flex-wrap justify-center gap-6 text-gray-700 text-lg mb-4 mt-4'>
                    <NavLink to='/terms$conditions' className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-900 hover:text-gray-700 no-underline font-semibold'}>Terms & Conditions</NavLink>
                    <NavLink to='/privacy-policy' className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-900 hover:text-gray-700 no-underline font-semibold'}>Privacy Policy</NavLink>
                    <NavLink to='/disclaimer-policy' className={({ isActive }) => isActive ? 'text-red-500 font-semibold' : 'text-gray-900 hover:text-gray-700 no-underline font-semibold'}>Disclaimer Policy</NavLink>
                </div>
                <h2 className='font-bold text-lg italic'>Imports By Wayne</h2>
                <h3 className='font-semibold text-gray-700 w-[95%]'>Kenya's Leading New & Used Car Importers & Exporters</h3>
                <p className="text-sm text-gray-600 w-[95%] sm:max-w-6xl mx-auto" style={{ fontFamily: '"Poppins", sans-serif' }}>
                    Imports_by_Wayne is a trusted name in Eastern Africa for high-quality vehicle imports.
                    We specialize in sourcing and delivering top-tier used cars from Singapore, Japan, the UK, and other
                    global markets straight to Kenya and across the region. Whether you're looking for SUVs,
                    sedans, or commercial vehicles, we provide a wide variety of options at competitive prices.
                    With a seamless importation process, transparent transactions, and dedicated customer support,
                    we ensure you get the best vehicle deals hassle-free.
                    <strong>Imports_by_Wayne – Your Reliable Partner for Car Importation in Kenya & Beyond.</strong>
                </p>
            </div>
            <div className='lg:hidden fixed bottom-4 right-4 h-[120px] w-[56px] p-2 flex flex-col justify-center items-center gap-3'>
                <div className='w-full h-full flex gap-3 flex-col justify-center items-center'>
                    <div onClick={() => navigate(userInfo ? '/cart' : '/login')} className='relative w-[40px] h-[40px] flex items-center justify-center rounded-full bg-gray-200 hover:bg-orange-100 transition duration-300 cursor-pointer animate-[scalePulse_1.5s_ease-in-out_infinite]'>
                        <span className='text-xl text-orange-500'><FaShoppingCart /></span>
                        {
                            cart_product_count !== 0 && <div className='absolute -top-1 -right-1 w-5 h-5 bg-green-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-sm'>
                                {cart_product_count}
                            </div>
                        }
                    </div>
                    <div
                        onClick={() => navigate(userInfo ? '/dashboard/my-wishlist' : '/login')}
                        className='relative w-[40px] h-[40px] flex items-center justify-center rounded-full bg-gray-200 hover:bg-red-100 transition duration-300 cursor-pointer animate-[scalePulse_1.5s_ease-in-out_infinite]'
                    >
                        <span className='text-xl text-red-500'>
                            <FaHeart />
                        </span>
                        {wishlist_count !== 0 && (
                            <div className='absolute -top-1 -right-1 w-5 h-5 bg-green-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-sm'>
                                {wishlist_count}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
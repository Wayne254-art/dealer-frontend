import React, { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { FaList } from 'react-icons/fa'
import { RxDashboard } from 'react-icons/rx'
import { RiProductHuntLine } from 'react-icons/ri'
import { BsChat, BsHeart } from 'react-icons/bs'
import { TfiLock } from 'react-icons/tfi'
import { BiLogInCircle } from 'react-icons/bi'
import api from '../api/api'
import { useDispatch } from 'react-redux'
import { user_reset } from '../store/reducers/auth.reducer'
import { reset_count } from '../store/reducers/cart.reducer'

const Dashboard = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [filterShow, setFilterShow] = useState(false)

    const handleNavClick = () => {
        if (window.innerWidth < 1024) {
            setFilterShow(false);
        }
    };

    const logout = async () => {
        try {
            await api.get('/customer/logout'); // No need to destructure data if not used
            localStorage.removeItem('accessToken');
            dispatch(user_reset());
            dispatch(reset_count());
            navigate('/login');
        } catch (error) {
            console.error('Logout failed:', error?.response?.data || error.message);
        }
    };

    return (
        <div className="bg-slate-100 pt-6">
            <div className="container mx-auto block lg:hidden px-4">
                <button
                    onClick={() => setFilterShow(!filterShow)}
                    className="p-2 bg-red-500 text-white rounded-md hover:bg-red-700 transition"
                >
                    <FaList />
                </button>
            </div>

            <div className="container mx-auto flex flex-col lg:flex-row py-6 px-4">
                <div
                    className={`
                    fixed lg:static z-50 bg-white rounded-lg shadow-md transition-all duration-300
                    p-4 w-[270px]
                    ${filterShow ? 'left-0' : '-left-[300px]'}
                    lg:left-0 lg:block
                `}
                >
                    <ul className="space-y-3 text-slate-700 text-sm">
                        <li className="flex items-center gap-3 hover:text-indigo-600 transition">
                            <RxDashboard className="text-xl" />
                            <Link onClick={() => handleNavClick()} to="/dashboard">Dashboard</Link>
                        </li>
                        <li className="flex items-center gap-3 hover:text-indigo-600 transition">
                            <RiProductHuntLine className="text-xl" />
                            <Link onClick={() => handleNavClick()} to="/dashboard/my-orders">My Orders</Link>
                        </li>
                        <li className="flex items-center gap-3 hover:text-indigo-600 transition">
                            <BsHeart className="text-xl" />
                            <Link onClick={() => handleNavClick()} to="/dashboard/my-wishlist">Wishlist</Link>
                        </li>
                        <li className="flex items-center gap-3 hover:text-indigo-600 transition">
                            <BsChat className="text-xl" />
                            <Link onClick={() => handleNavClick()} to="/dashboard/chat">Chat Sellers</Link>
                        </li>
                        <li className="flex items-center gap-3 hover:text-indigo-600 transition">
                            <TfiLock className="text-xl" />
                            <Link onClick={() => handleNavClick()} to="/dashboard/change-password">Change Password</Link>
                        </li>
                        <li
                            onClick={logout}
                            className="flex items-center gap-3 text-red-600 hover:text-red-700 transition cursor-pointer"
                        >
                            <BiLogInCircle className="text-xl" />
                            <span>Logout</span>
                        </li>
                    </ul>
                </div>
                <div className="flex-1 mt-4 lg:mt-0 lg:ml-6">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default Dashboard
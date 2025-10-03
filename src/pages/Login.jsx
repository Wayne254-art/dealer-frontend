import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { customer_login, messageClear } from '../store/reducers/auth.reducer'
import toast from 'react-hot-toast'
import FadeLoader from 'react-spinners/FadeLoader'
import { DASHBOARD_URL, FRONTEND_URL } from '../utils/config'
import { FaFacebookF } from 'react-icons/fa'
import { AiOutlineGoogle } from 'react-icons/ai'
import { Link } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
  const { loader, successMessage, errorMessage, userInfo } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const [state, setState] = useState({
    email: '',
    password: '',
  })

  const inputHandle = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value
    })
  }

  const login = (e) => {
    e.preventDefault()
    dispatch(customer_login(state))
  }

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage)
      dispatch(messageClear())
    }
    if (errorMessage) {
      toast.error(errorMessage)
      dispatch(messageClear())
    }
    if (userInfo) {
      navigate('/')
    }
  }, [successMessage, errorMessage, dispatch, navigate, userInfo])

  return (
    <div className='w-screen bg-[url("/images/auth.jpg")] min-h-screen bg-cover bg-center flex justify-center items-center'>
      {
        loader &&
        <div className='w-screen h-screen flex justify-center items-center fixed left-0 top-0 bg-[#38303033] z-[899]'>
          <FadeLoader />
        </div>
      }
      <div className='w-[90%] max-w-[500px] bg-white rounded-md p-6 lg:p-8 shadow-xl'>
        <div className='h-[70px] flex justify-center items-center'>
          <div className='w-[180px] h-[50px]'>
            <img src={`${FRONTEND_URL}/images/logo.png`} alt='company_logo' className='w-full h-full object-contain' />
          </div>
        </div>
        <h2 className='text-center w-full text-xl text-slate-600 font-bold'>Welcome Back!</h2>
        <form onSubmit={login} className='text-slate-600 mt-4'>
          <div className='flex flex-col gap-1 mb-4'>
            <label htmlFor='email'>Email</label>
            <input onChange={inputHandle} value={state.email} type='email' className='w-full px-3 py-2 border border-slate-200 outline-none focus:border-red-500 rounded-md' id='email' name='email' placeholder='Enter your email' required />
          </div>
          <div className='flex flex-col gap-1 mb-4'>
            <label htmlFor='password'>Password</label>
            <input onChange={inputHandle} value={state.password} type='password' className='w-full px-3 py-2 border border-slate-200 outline-none focus:border-red-500 rounded-md' id='password' name='password' placeholder='Enter your password' required />
          </div>
          <button className='px-8 w-full py-2 bg-red-500 shadow-lg hover:shadow-red-500/50 text-white rounded-md'>Login</button>
        </form>
        <div className='flex justify-center items-center py-2'>
          <div className='h-[1px] bg-slate-300 w-[95%]' />
          <span className='px-3 text-slate-600'>or</span>
          <div className='h-[1px] bg-slate-300 w-[95%]' />
        </div>
        <button className='w-full py-2 bg-blue-500 shadow hover:shadow-blue-500/50 text-white rounded-md flex justify-center items-center gap-2 mb-3'>
          <span><FaFacebookF /></span>
          <span>Login with Facebook</span>
        </button>
        <button className='w-full py-2 bg-orange-500 shadow hover:shadow-orange-500/50 text-white rounded-md flex justify-center items-center gap-2 mb-3'>
          <span><AiOutlineGoogle /></span>
          <span>Login with Google</span>
        </button>
        <div className='text-center text-slate-600 pt-1'>
          <p>Have no Account? <Link to='/register' className='text-red-500 hover:underline'>Register</Link></p>
        </div>
        <div className='text-center text-slate-600 pt-1 underline'>
          <p><Link to={`${DASHBOARD_URL}/register`} className='text-red-500 hover:text-red-700'>Register</Link> a seller Account</p>
        </div>
      </div>
    </div>
  )
}

export default Login
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { get_cart_products, delete_cart_product, messageClear, quantity_inc, quantity_dec } from '../store/reducers/cart.reducer'
import { FaShoppingCart } from 'react-icons/fa'
import logo from '../assets/logo.png'

const Cart = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { userInfo } = useSelector(state => state.auth)
    const { cart_products, successMessage, price, buy_product_item, subtotal, vat, total, shipping_fee, outofstock_products } = useSelector(state => state.cart)

    const redirect = () => {
        navigate('/shipping', {
            state: {
                products: cart_products,
                price: price,              // Total of product prices
                shipping_fee: shipping_fee,
                subtotal: subtotal,        // price + shipping
                vat: vat,                  // 16% of subtotal
                total: total,              // subtotal + VAT
                items: buy_product_item    // Total quantity
            }
        });
    };


    useEffect(() => {
        dispatch(get_cart_products(userInfo.id))
    }, [dispatch, userInfo.id])

    useEffect(() => {
        if (successMessage) {
            toast.success(successMessage)
            dispatch(messageClear())
            dispatch(get_cart_products(userInfo.id))
        }
    }, [successMessage, dispatch, userInfo.id])

    const inc = (quantity, stock, cart_id) => {
        console.log("INC:", { quantity, stock, cart_id });
        if (quantity < stock) {
            dispatch(quantity_inc(cart_id));
        }
    }

    const dec = (quantity, cart_id) => {
        if (quantity > 1) {
            dispatch(quantity_dec(cart_id));
        }
    }

    return (
        <div>
            <section className='bg-[url("../public/images/banner/cart.jpg")] h-[220px] mt-6 bg-cover bg-no-repeat relative bg-left'>
                <div className='absolute left-0 top-0 w-full h-full bg-[#2422228a]'>
                    <div className='w-[90%] h-full mx-auto'>
                        <div className='flex flex-col justify-center gap-1 items-center h-full w-full text-white'>
                            <div className='h-[70px] flex justify-center items-center'>
                                <Link to='/' className='w-[180px] h-[50px]'>
                                    <img className='w-full h-full' src={logo} alt="" />
                                </Link>
                            </div>
                            <div className='flex justify-center items-center gap-2 text-2xl w-full'>
                                <Link to='/'>Home</Link>
                                <span className='pt-2'><MdOutlineKeyboardArrowRight /></span>
                                <span>cart</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='bg-[#eeeeee]'>
                <div className='w-[90%] mx-auto py-16'>
                    {
                        cart_products.length > 0 || outofstock_products.length > 0 ? <div className='flex flex-wrap'>
                            <div className='lg:w-[67%] w-full'>
                                <div className='flex flex-col gap-3'>
                                    <div className='bg-white p-4'>
                                        <h2 className='text-md text-green-500 font-semibold'>You Shopped in ({cart_products.length}) Shops</h2>
                                    </div>
                                    {
                                        cart_products.map((p, i) =>
                                            <div key={i} className='flex bg-white p-4 flex-col gap-2'>
                                                <div className='flex justify-start items-center'>
                                                    <h2 className='text-md text-slate-600'>{p.shopName}</h2>
                                                </div>
                                                {
                                                    p.products.map((pt, i) =>
                                                        <div key={i} className='w-full flex flex-wrap border-b py-2'>
                                                            <div className="flex w-full lg:w-7/12 gap-4 items-center">
                                                                {/* Product Image */}
                                                                <img
                                                                    className="w-20 h-20 rounded object-cover shadow"
                                                                    src={pt.productInfo.images[0]}
                                                                    alt={pt.productInfo.title}
                                                                />

                                                                {/* Product Details */}
                                                                <div className="flex flex-col gap-1 text-slate-700">
                                                                    <h2 className="text-md font-semibold">{pt.productInfo.title}</h2>
                                                                    <span className="text-sm text-slate-500">Category: {pt.productInfo.category}</span>
                                                                    <span className="text-sm text-slate-500">Brand: {pt.productInfo.brand}</span>
                                                                </div>
                                                            </div>

                                                            <div className='flex justify-between lg:w-5/12 w-full'>
                                                                <div className='lg:p-4'>
                                                                    <h2 className='text-lg text-orange-500'>Ksh.{pt.productInfo.price - Math.floor((pt.productInfo.price * pt.productInfo.discount) / 100)} </h2>
                                                                    <p className='line-through'>{pt.productInfo.price}</p>
                                                                    <p>-{pt.productInfo.discount}%</p>
                                                                </div>
                                                                <div className='flex flex-col items-center gap-2'>
                                                                    <div className="flex bg-slate-200 h-[30px] justify-center items-center text-xl rounded overflow-hidden">
                                                                        {/* Decrement */}
                                                                        <div
                                                                            onClick={() => dec(pt.quantity, pt.id)}
                                                                            className={`px-3 ${pt.quantity <= 1 ? 'text-gray-400 cursor-not-allowed' : 'cursor-pointer hover:bg-slate-300'
                                                                                }`}
                                                                        >
                                                                            -
                                                                        </div>

                                                                        {/* Quantity */}
                                                                        <div className="px-3">{pt.quantity}</div>

                                                                        {/* Increment */}
                                                                        <div
                                                                            onClick={() => inc(pt.quantity, pt.productInfo.stock, pt.id)}
                                                                            className={`px-3 ${pt.quantity >= pt.productInfo.stock ? 'text-gray-400 cursor-not-allowed' : 'cursor-pointer hover:bg-slate-300'
                                                                                }`}
                                                                        >
                                                                            +
                                                                        </div>
                                                                    </div>
                                                                    <button onClick={() => dispatch(delete_cart_product(p.id))} className='px-7 py-[3px] rounded-sm bg-red-500 text-white'>Delete</button>
                                                                </div>
                                                            </div>
                                                        </div>)
                                                }
                                            </div>)
                                    }
                                    {
                                        outofstock_products.length > 0 && <div className='flex flex-col gap-3'>
                                            <div className='bg-white p-4'>
                                                <h2 className='text-md text-red-500 font-semibold'>Out of Stock  {outofstock_products.length}</h2>
                                            </div>
                                            <div className='bg-white p-4'>
                                                {
                                                    outofstock_products.map((p, i) =>
                                                        <div key={i} className='w-full flex flex-wrap'>
                                                            <div className='flex w-full gap-2 lg:w-7/12'>
                                                                <div className='flex gap-2 justify-start items-center'>
                                                                    <img className='w-[80px] h-[80px]' src={p.products[0].images[0]} alt={p.title} />
                                                                    <div className='pr-4 text-slate-600'>
                                                                        <h2 className='text-md'>{p.products[0].title}</h2>
                                                                        <span className='text-sm'>Brand : {p.products[0].brand}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className='flex justify-between lg:w-5/12 w-full'>
                                                                <div className='lg:p-4'>
                                                                    <h2 className='text-lg text-orange-500'>Ksh.{p.products[0].price - Math.floor((p.products[0].price * p.products[0].discount) / 100)} </h2>
                                                                    <p className='line-through'>{p.products[0].price}</p>
                                                                    <p>-{p.products[0].discount}%</p>
                                                                </div>
                                                                <div className='flex gap-2 flex-col'>
                                                                    <div className='flex bg-slate-200 h-[30px] justify-center items-center text-xl'>
                                                                        <div onClick={() => dec(p.quantity, p.id)} className='px-3 cursor-pointer'>-</div>
                                                                        <div className='px-3'>{p.quantity}</div>
                                                                        <div onClick={() => dec(p.quantity, p.products[0].stock, p.id)} className='px-3 cursor-pointer'>+</div>
                                                                    </div>
                                                                    <button onClick={() => dispatch(delete_cart_product(p.id))} className='px-5 py-[3px] bg-red-500 text-white'>Delete</button>
                                                                </div>
                                                            </div>
                                                        </div>)
                                                }
                                            </div>
                                        </div>
                                    }
                                </div>
                            </div>
                            <div className='lg:w-[33%] w-full'>
                                <div className='mt-5 lg:pl-4 lg:mt-0'>
                                    {
                                        cart_products.length > 0 && <div className='bg-white p-3 text-slate-600 flex flex-col gap-3'>
                                            <h2 className='text-xl font-bold'>Order Summary</h2>
                                            <div className='flex justify-between items-center'>
                                                <span>{buy_product_item} Item(s)</span>
                                                <span>Ksh.{price}</span>
                                            </div>
                                            <div className='flex justify-between items-center'>
                                                <span>Shipping Fee</span>
                                                <span>Ksh.{shipping_fee}</span>
                                            </div>
                                            <div className='flex justify-between items-center'>
                                                <span>Subtotal</span>
                                                <span>Ksh.{subtotal}</span>
                                            </div>
                                            <div className='flex justify-between items-center'>
                                                <span>Vat (16%)</span>
                                                <span>Ksh.{vat}</span>
                                            </div>
                                            <div className='flex gap-2'>
                                                <input className='w-full px-3 py-2 border border-slate-200 outline-0 focus:border-green-500 rounded-sm' type="text" placeholder='Input Voucher Coupon' />
                                                <button className='px-5 py-[1px] bg-blue-500 text-white rounded-sm uppercase text-sm'>Apply</button>
                                            </div>
                                            <div className='flex justify-between items-center'>
                                                <span>Total</span>
                                                <span className='text-lg text-orange-500'>Ksh.{total}</span>
                                            </div>
                                            <button onClick={redirect} className='px-5 py-[6px] rounded-sm hover:shadow-orange-500/20 hover:shadow-lg bg-orange-500 text-sm text-white uppercase'>Checkout {buy_product_item} Products</button>
                                        </div>
                                    }
                                </div>
                            </div>
                        </div> :
                            <div className="flex flex-col items-center justify-center gap-6">
                                <FaShoppingCart className="text-gray-400 text-6xl" />
                                <p className="text-lg text-gray-600">Your cart is empty</p>

                                {/* Shop Now Button */}
                                <Link
                                    className="px-6 py-2 bg-indigo-500 text-white rounded-lg shadow-md hover:bg-indigo-600 transition duration-200"
                                    to="/shop"
                                >
                                    Shop Now
                                </Link>
                            </div>
                    }
                </div>
            </section>
        </div>
    )
}

export default Cart
import React, { useState } from 'react'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'
import { useDispatch, useSelector } from 'react-redux'
import { place_order } from '../store/reducers/order.reducer'
import logo from '../assets/logo.png'
import { FaStarOfLife } from 'react-icons/fa6'

const Shipping = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { userInfo } = useSelector(state => state.auth)
    const { loader } = useSelector(state => state.order)
    const { state: { products, price, shipping_fee, subtotal, vat, total, items } } = useLocation();
    const [res, setRes] = useState(false)
    const [state, setState] = useState({
        name: '',
        address: '',
        phone: '',
        post: '',
        county: '',
        city: "",
        area: "",
        street: "",
        color: "",
        size: "",
    })
    const inputHandle = (e) => {
        setState({
            ...state,
            [e.target.name]: e.target.value
        })
    }
    const save = (e) => {
        e.preventDefault()
        const { name, address, phone, post, county, city, area, street } = state;
        if (name && address && phone && post && county && city && area && street) {
            setRes(true)
        }
    }

    const placeOrder = () => {
        dispatch(
            place_order({
                products,
                price, // subtotal before shipping
                shipping_fee,
                subtotal,
                vat,
                total,
                shippingInfo: state,
                userId: userInfo.id,
                navigate,
                items,
            })
        );
    };


    return (
        <div>
            <section className='bg-[url("../public/images/banner/order.jpg")] h-[220px] mt-6 bg-cover bg-no-repeat relative bg-left'>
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
                                <span>Place Order</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='bg-[#eeeeee]'>
                <div className='w-full lg:w-[85%] mx-auto py-16'>
                    <div className='w-full flex flex-col lg:flex-row'>
                        <div className='w-full px-4 pt-4'>
                            <div className="flex flex-col gap-3">
                                <div className="bg-white p-6 shadow-sm rounded-md">
                                    {
                                        !res && <>
                                            <h2 className='text-slate-600 font-bold pb-3'>Shipping Information</h2>
                                            <form onSubmit={save}>
                                                <div className='flex flex-col lg:flex-row gap-2 w-full text-slate-600'>
                                                    <div className='flex flex-col gap-1 mb-2 w-full'>
                                                        <label htmlFor="name" className='flex flex-row gap-1'>Full Name<FaStarOfLife size='8' className='text-red-600' /></label>
                                                        <input onChange={inputHandle} value={state.name} type="text" className='w-full px-3 py-2 border border-slate-200 outline-none focus:border-indigo-500 rounded-md' name='name' placeholder='Enter your full names' id='name' required />
                                                    </div>
                                                    <div className='flex flex-col gap-1 mb-2 w-full'>
                                                        <label htmlFor="address" className='flex flex-row gap-1'>Address<FaStarOfLife size='8' className='text-red-600' /></label>
                                                        <input onChange={inputHandle} value={state.address} type="text" className='w-full px-3 py-2 border border-slate-200 outline-none focus:border-indigo-500 rounded-md' name='address' placeholder='Enter your Building name & House no.' id='address' required />
                                                    </div>
                                                </div>
                                                <div className='flex flex-col lg:flex-row gap-2 w-full text-slate-600'>
                                                    <div className='flex flex-col gap-1 mb-2 w-full'>
                                                        <label htmlFor="phone" className='flex flex-row gap-1'>Phone no.<FaStarOfLife size='8' className='text-red-600' /></label>
                                                        <input onChange={inputHandle} value={state.phone} type="tel" className='w-full px-3 py-2 border border-slate-200 outline-none focus:border-indigo-500 rounded-md' name='phone' pattern='^07\d{8}$' inputMode='numeric' maxLength={10} placeholder='07xxxxxxx' id='phone' required />
                                                    </div>
                                                    <div className='flex flex-col gap-1 mb-2 w-full'>
                                                        <label htmlFor="post" className='flex flex-row gap-1'>Postal Code<FaStarOfLife size='8' className='text-red-600' /></label>
                                                        <input onChange={inputHandle} value={state.post} type="text" className='w-full px-3 py-2 border border-slate-200 outline-none focus:border-indigo-500 rounded-md' name='post' placeholder='Enter your postal code' id='post' required />
                                                    </div>
                                                </div>
                                                <div className='flex flex-col lg:flex-row gap-2 w-full text-slate-600'>
                                                    <div className='flex flex-col gap-1 mb-2 w-full'>
                                                        <label htmlFor="county" className='flex flex-row gap-1'>County<FaStarOfLife size='8' className='text-red-600' /></label>
                                                        <input onChange={inputHandle} value={state.county} type="text" className='w-full px-3 py-2 border border-slate-200 outline-none focus:border-indigo-500 rounded-md' name='county' placeholder='Enter your county' id='county' required />
                                                    </div>
                                                    <div className='flex flex-col gap-1 mb-2 w-full'>
                                                        <label htmlFor="city" className='flex flex-row gap-1'>City<FaStarOfLife size='8' className='text-red-600' /></label>
                                                        <input onChange={inputHandle} value={state.city} type="text" className='w-full px-3 py-2 border border-slate-200 outline-none focus:border-indigo-500 rounded-md' name='city' placeholder='Enter your city' id='city' required />
                                                    </div>
                                                </div>
                                                <div className='flex flex-col lg:flex-row gap-2 w-full text-slate-600'>
                                                    <div className='flex flex-col gap-1 mb-2 w-full'>
                                                        <label htmlFor="area" className='flex flex-row gap-1'>Estate/Area<FaStarOfLife size='8' className='text-red-600' /></label>
                                                        <input onChange={inputHandle} value={state.area} type="text" className='w-full px-3 py-2 border border-slate-200 outline-none focus:border-indigo-500 rounded-md' name='area' placeholder='Enter your estate/area of residence' id='area' required />
                                                    </div>
                                                    <div className='flex flex-col gap-1 mb-2 w-full'>
                                                        <label htmlFor="street" className='flex flex-row gap-1'>Street/Building name<FaStarOfLife size='8' className='text-red-600' /></label>
                                                        <input onChange={inputHandle} value={state.street} type="text" className='w-full px-3 py-2 border border-slate-200 outline-none focus:border-indigo-500 rounded-md' name='street' placeholder='Enter name of your street' id='street' required />
                                                    </div>
                                                </div>
                                                <div className='flex flex-col gap-1 mt-3 w-full'>
                                                    <button type='submit' className='px-3 py-[6px] rounded-sm hover:shadow-indigo-500/20 hover:shadow-lg bg-indigo-500 text-white'>Save</button>
                                                </div>
                                            </form>
                                        </>
                                    }
                                    {
                                        res && <div className='flex flex-col gap-1'>
                                            <h2 className='text-slate-600 font-semibold pb-2'>Deliver to {state.name}</h2>
                                            <p>
                                                <span className='bg-blue-200 text-blue-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded'>Home</span>
                                                <span className='text-slate-600 text-sm'>{state.address} {state.county} {state.city} {state.area}</span>
                                                <span onClick={() => setRes(false)} className='text-indigo-500 cursor-pointer'> change</span>
                                            </p>
                                            <p className='text-slate-600 text-sm'>Email to orders@wayneautosaleske.com</p>
                                        </div>
                                    }
                                </div>
                                {products.map((p, i) => (
                                    <div key={i} className="bg-white rounded-md shadow-sm p-4 mb-6">
                                        {/* Shop Name */}
                                        <div className="mb-3 border-b pb-2">
                                            <h2 className="text-lg font-semibold text-gray-700">{p.shopName}</h2>
                                        </div>

                                        {/* Product List */}
                                        <div className="space-y-4">
                                            {p.products.map((pt, j) => {
                                                const product = pt.productInfo;
                                                const discountedPrice = product.price - Math.floor((product.price * product.discount) / 100);

                                                return (
                                                    <div key={product.productId} className="flex flex-col sm:flex-row justify-between gap-4 border-b pb-4">
                                                        {/* Product Image + Info */}
                                                        <div className="flex gap-4 items-start w-full sm:w-2/3">
                                                            <img
                                                                src={product.images[0]}
                                                                alt={product.title}
                                                                className="w-[80px] h-[80px] rounded-md object-cover border"
                                                            />
                                                            <div>
                                                                <h3 className="text-base font-medium text-gray-800">{product.title}</h3>
                                                                <p className="text-sm text-gray-500">Brand: {product.brand}</p>
                                                                <p className="text-sm text-gray-500">Color: {product.color}</p>
                                                                <p className="text-sm text-gray-500">Size: {product.size}</p>
                                                            </div>
                                                        </div>

                                                        {/* Pricing */}
                                                        <div className="text-right sm:text-left w-full sm:w-1/3 flex flex-col justify-center">
                                                            <h4 className="text-lg font-bold text-orange-500">Ksh. {discountedPrice.toLocaleString()}</h4>
                                                            <p className="text-sm line-through text-gray-400">Ksh. {product.price.toLocaleString()}</p>
                                                            <p className="text-sm text-green-600 font-medium">-{product.discount}%</p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="w-full p-4">
                            <div className="bg-white font-medium p-5 text-slate-600 flex flex-col gap-4 rounded-md shadow-sm">
                                <h2 className="text-xl font-semibold text-gray-800">🧾 Order Summary</h2>

                                <div className="flex justify-between">
                                    <span>Total Items ({items})</span>
                                    <span>Ksh. {price.toLocaleString()}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Delivery Fee</span>
                                    <span>Ksh. {shipping_fee.toLocaleString()}</span>
                                </div>

                                {/* <div className="flex justify-between">
                                    <span>Expected Delivery</span>
                                    <span className="text-sm text-gray-700">{getExpectedDeliveryDate()}</span>
                                </div> */}

                                <div className="flex justify-between font-semibold">
                                    <span>Sub Total</span>
                                    <span>Ksh. {subtotal.toLocaleString()}</span>
                                </div>

                                <div className="flex justify-between font-semibold">
                                    <span>VAT (16%)</span>
                                    <span>Ksh. {vat.toLocaleString()}</span>
                                </div>

                                <div className='flex gap-2'>
                                    <input className='w-full px-3 py-2 border border-slate-200 outline-0 focus:border-green-500 rounded-sm' type="text" placeholder='Input Voucher Coupon' />
                                    <button className='px-5 py-[1px] bg-blue-500 text-white rounded-sm uppercase text-sm'>Apply</button>
                                </div>

                                <div className="flex justify-between font-semibold">
                                    <span>Total Payment</span>
                                    <span>Ksh. {total.toLocaleString()}</span>
                                </div>

                                <div className="flex justify-between text-black text-lg font-bold border-t pt-2 mt-2">
                                    <span>Total</span>
                                    <span>Ksh. {total.toLocaleString()}</span>
                                </div>

                                <button
                                    onClick={placeOrder}
                                    disabled={!res || loader}
                                    className={`w-full px-5 py-2 rounded-sm text-sm text-white uppercase transition duration-300 ${res
                                        ? 'bg-orange-500 hover:shadow-lg hover:shadow-orange-500/40 cursor-pointer'
                                        : 'bg-orange-300 cursor-not-allowed'
                                        }`}
                                >
                                    {loader ? 'Placing...' : 'Place Order'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Shipping
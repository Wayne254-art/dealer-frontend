import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { get_order } from '../../store/reducers/order.reducer'

const Order = () => {

    const { orderId } = useParams()
    const dispatch = useDispatch()
    const { myOrder } = useSelector(state => state.order)
    const { userInfo } = useSelector(state => state.auth)

    useEffect(() => {
        dispatch(get_order(orderId))
    }, [orderId, dispatch])

    return (
        <div className="bg-white p-6 rounded-md shadow-md space-y-6">
            {/* Order Header */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                <h2 className="text-lg font-semibold text-slate-700 w-full truncate">
                    Order <span className="text-indigo-600">#{myOrder.id}</span>
                </h2>
                <span className="text-sm text-slate-500 truncate">{myOrder.date}</span>
            </div>

            {/* Shipping & Payment Info */}
            <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-700">
                {/* Shipping */}
                <div className="space-y-2">
                    <h3 className="font-semibold">Deliver to: {myOrder.shippingInfo?.name}</h3>
                    <p>
                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                            Home
                        </span>
                        <span className="ml-2">
                            {myOrder.shippingInfo?.address}, {myOrder.shippingInfo?.province}, {myOrder.shippingInfo?.city}, {myOrder.shippingInfo?.area}
                        </span>
                    </p>
                    <p className="text-slate-600 font-medium">Email: {userInfo.email}</p>
                </div>

                {/* Price & Status */}
                <div className="space-y-2">
                    <p>
                        <strong>Total:</strong> Ksh. {myOrder.total}
                        <span className="text-xs text-slate-500">(includes shipping)</span>
                    </p>
                    <p>
                        <strong>Payment:</strong>{' '}
                        <span className={`text-xs font-medium px-3 py-0.5 rounded-md 
                                    ${myOrder.payment_status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {myOrder.payment_status}
                        </span>
                    </p>
                    <p>
                        <strong>Status:</strong>{' '}
                        <span className={`text-xs font-medium px-3 py-0.5 rounded-md 
                                   ${myOrder.delivery_status === 'paid' ? 'bg-indigo-100 text-indigo-800' : 'bg-red-100 text-red-800'}`}>
                            {myOrder.delivery_status}
                        </span>
                    </p>
                </div>
            </div>

            {/* Product List */}
            <div>
                <h3 className="text-lg font-semibold text-slate-700 mb-4">Products</h3>
                <div className="space-y-4">
                    {myOrder.products?.map((p, i) => (
                        <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4">
                            <div className="flex items-start gap-4">
                                <img src={p.images[0]} alt={p.name} className="w-[60px] h-[60px] object-cover rounded-md" />
                                <div className="space-y-1 text-sm">
                                    <Link className="text-slate-700 font-medium hover:underline">{p.name}</Link>
                                    <p className="text-slate-600">
                                        <span className="mr-3">Brand: <span className="font-semibold">{p.brand}</span></span>
                                        <span>Qty: <span className="font-semibold">{p.quantity}</span></span>
                                    </p>
                                </div>
                            </div>
                            <div className="text-sm text-right space-y-1 text-slate-600">
                                <p className="text-orange-500 font-semibold">
                                    Ksh. {p.price - Math.floor((p.price * p.discount) / 100)}
                                </p>
                                <p className="line-through">Ksh. {p.price}</p>
                                <p className="text-xs text-red-500">-{p.discount}%</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Order
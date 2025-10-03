
import React, { useState } from 'react';
import Paystack from '../components/Paystack';
import { useLocation } from 'react-router-dom';
import { FRONTEND_URL } from '../utils/config';

const Payment = () => {
    const { state: { orderId, total, items } } = useLocation();
    const [paymentMethod, setPaymentMethod] = useState('paystack');

    return (
        <div>
            <section className="bg-[#eeeeee]">
                <div className="w-[90%] mx-auto py-16 mt-4">
                    <div className="flex flex-col-reverse lg:flex-row gap-4">

                        {/* Payment Methods */}
                        <div className="lg:w-7/12 w-full">
                            <div className="bg-white rounded-md shadow-sm p-4">
                                <h2 className="text-lg font-semibold mb-4 text-gray-700">Select Payment Method</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    {[
                                        { name: 'Paystack', value: 'paystack' },
                                        { name: 'Airtel', value: 'airtel' },
                                        { name: 'M-pesa', value: 'mpesa' },
                                        { name: 'Stripe', value: 'stripe' },
                                    ].map(({ name, value }) => (
                                        <div
                                            key={value}
                                            onClick={() => setPaymentMethod(value)}
                                            className={`cursor-pointer border rounded-md py-4 flex flex-col items-center justify-center transition hover:shadow-md ${paymentMethod === value ? 'bg-indigo-100 border-indigo-400' : 'bg-slate-100'
                                                }`}
                                        >
                                            <img
                                                src={`${FRONTEND_URL}/images/payment/${value}.png`}
                                                alt={name}
                                                className="w-20 h-20 object-cover mb-2"
                                            />
                                            <span className="text-sm text-gray-700">{name}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6">
                                    {paymentMethod === 'paystack' && <Paystack orderId={orderId} total={total} />}
                                    {(paymentMethod === 'airtel' || paymentMethod === 'mpesa' || paymentMethod === 'stripe') && (
                                        <div className="w-full px-4 py-8 bg-slate-50 rounded-md text-center">
                                            <button className="px-10 py-[6px] rounded-sm hover:shadow-orange-500/20 hover:shadow-lg bg-orange-500 text-white">
                                                Coming Soon
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:w-5/12 w-full">
                            <div className="bg-white rounded-md shadow p-5 text-slate-600 flex flex-col gap-3">
                                <h2 className="text-lg font-semibold text-gray-700">Order Summary</h2>
                                <div className="flex justify-between items-center">
                                    <span>{items} items (incl. tax & shipping)</span>
                                    <span>Ksh. {total.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center font-semibold border-t pt-3 mt-2">
                                    <span>Total Amount</span>
                                    <span className="text-lg text-orange-500">Ksh. {total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Payment;
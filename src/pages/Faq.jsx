import React, { useEffect, useState } from 'react';
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux';
import { get_all_faq } from '../store/reducers/home.reducers';

const Faq = () => {
    const dispatch = useDispatch();
    const { faqs } = useSelector((state) => state.home);
    const [activeIndex, setActiveIndex] = useState(null);

    useEffect(() => {
        dispatch(get_all_faq());
    }, [dispatch]);

    const toggle = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    return (
        <div className="py-12 px-4">
            <div className="lg:w-[90%] xl:w-[75%] w-full px-4 lg:px-12 py-10 bg-[#f5f8fd] mx-auto">
                <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800">
                    Frequently Asked Questions
                </h2>

                {faqs.length > 0 ? (
                    <div className="grid lg:grid-cols-2 grid-cols-1 gap-6">
                        {faqs.map((item, index) => (
                            <div
                                key={index}
                                className={`bg-white rounded-md p-4 shadow-sm border transition-all duration-300 self-start ${activeIndex === index ? 'border-red-500' : 'border-transparent'
                                    }`}
                            >
                                <button
                                    className="w-full text-left font-semibold flex justify-between items-center text-gray-800"
                                    onClick={() => toggle(index)}
                                >
                                    <span>{item.question}</span>
                                    <span className='font-bold text-2xl'>{activeIndex === index ? <RiArrowUpSLine /> : <RiArrowDownSLine />}</span>
                                </button>
                                <AnimatePresence initial={false}>
                                    {activeIndex === index && (
                                        <motion.div
                                            key={`content-${index}`}
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="mt-4 text-gray-600 text-sm">{item.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-500 text-lg">
                        No questions available at the moment. Check back later.
                    </p>
                )}

                <div className="flex justify-center mt-10">
                    <button className="bg-red-500 hover:bg-red-600 hover:shadow-xl hover:shadow-red-400 hover:cursor-pointer text-white font-semibold px-6 py-3 rounded-md transition duration-300 uppercase">
                        Learn more
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Faq;

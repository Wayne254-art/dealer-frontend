import React from 'react';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { FaCarSide, FaUsers, FaGlobe } from 'react-icons/fa';

const stats = [
    { label: 'Years in Business', end: 8, suffix: '+', icon: null, highlight: true },
    { label: 'Certified Clients', end: 4800, suffix: '+', icon: <FaUsers /> },
    { label: 'Cars Sold', end: 3000, suffix: '+', icon: <FaCarSide /> },
    { label: 'Imported Cars', end: 2500, suffix: '+', icon: <FaGlobe /> },
];

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: i => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.2, type: 'spring', stiffness: 100 }
    })
};

export default function BusinessStats() {
    return (
        <motion.div
            className="p-8 w-full lg:w-[90%] mx-auto my-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            <div className="grid grid-cols-1 lg:grid-cols-4 items-center text-center gap-6">
                {stats.map((s, idx) => (
                    <motion.div
                        key={s.label}
                        custom={idx}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        className={`flex flex-col items-center ${idx === 1 ? 'border-l border-gray-200 pl-6' : ''
                            }`}
                    >
                        {s.icon && (
                            <div className="text-3xl text-red-500 mb-2">
                                {s.icon}
                            </div>
                        )}
                        <h2
                            className={`font-extrabold ${s.highlight
                                ? 'text-6xl text-red-500'
                                : 'text-3xl text-gray-900'
                                } leading-none`}
                        >
                            <CountUp end={s.end} duration={2} suffix={s.suffix} separator="," />
                        </h2>
                        <p className="uppercase text-sm tracking-widest text-gray-500 mt-1">
                            {s.label}
                        </p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
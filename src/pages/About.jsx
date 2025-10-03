import React from 'react'
import { DASHBOARD_URL, FRONTEND_URL } from '../utils/config'
import { Link } from 'react-router-dom'
import { BiSolidTagAlt } from "react-icons/bi"
import BusinessStats from '../components/BusinessStats'
import TeamSection from '../components/TeamSection'

const About = () => {
    return (
        <div>
            <div className="w-[90%] flex flex-col lg:flex-row gap-10 items-center justify-between px-4 py-12 mx-auto bg-white">
                <div className="flex-1 space-y-6 w-8/12">
                    <h2 className="text-2xl md:text-xl font-bold text-gray-900 capitalize">About our company</h2>

                    <h3 className="text-xl font-semibold text-gray-700">
                        Connecting Kenya’s Trusted Car Sellers with Serious Buyers
                    </h3>

                    <p className="text-gray-600 leading-relaxed">
                        Wayne_Auto_Sales is a premier online platform built to revolutionize how car dealers and private sellers in Kenya connect with buyers.
                        Whether you’re a seasoned dealer or selling your first car, our platform offers tools, exposure, and simplicity tailored for the local market.
                    </p>

                    <blockquote className="border-l-4 border-red-500 pl-4 text-gray-700 font-medium italic">
                        "Our mission is to make automotive buying and selling more transparent, accessible, and efficient across Kenya."
                    </blockquote>

                    <p className="text-gray-600 leading-relaxed">
                        From feature-packed seller packages like <span className="font-semibold text-gray-800">Supercharged</span> and <span className="font-semibold text-gray-800">Turbo</span>, to a seamless chat system that connects buyers and sellers in real-time — Wayne_Auto_Sales gives every listing the attention it deserves.
                        We're not just building a platform — we're building trust, convenience, and a community.
                    </p>
                    <Link
                        to={`${DASHBOARD_URL}/login`}
                        className="group flex flex-row items-center gap-3 w-fit bg-red-500 border-2 border-red-600 text-white py-3 px-6 rounded-2xl uppercase font-bold text-lg mt-6 shadow-lg hover:bg-white hover:text-red-600 transition duration-300 ease-in-out hover:shadow-xl"
                    >
                        <BiSolidTagAlt
                            size={32}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                        />
                        Sell With Us
                    </Link>
                </div>
                <div className="hidden lg:flex w-4/12">
                    <img
                        src={`${FRONTEND_URL}/images/office.jpeg`}
                        alt="Modern office interior"
                        className="rounded-2xl w-full h-[400px] object-cover"
                    />
                </div>
            </div>
            <div className='py-4'>
                <BusinessStats />
            </div>
            <div className='py-6'>
                <TeamSection />
            </div>
        </div>
    )
}

export default About
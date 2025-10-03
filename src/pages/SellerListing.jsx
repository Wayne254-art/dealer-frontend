import React, { useEffect } from 'react'
import { FaExternalLinkAlt, FaMapMarkerAlt, FaUserClock } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import ListingCards from '../components/listings/ListingCards';
import { get_all_listing_by_seller } from '../store/reducers/home.reducers';
import { IoMdChatbubbles } from 'react-icons/io';
import fallbackImage from '../assets/seller.png';

const SellerListing = () => {
    const { slug } = useParams()
    const dispatch = useDispatch()
    const { listings, seller } = useSelector(state => state.home)

    useEffect(() => {
        dispatch(get_all_listing_by_seller(slug))
    }, [slug, dispatch])

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'long' });
        const year = date.getFullYear();

        const getSuffix = (d) => {
            if (d > 3 && d < 21) return 'th';
            switch (d % 10) {
                case 1: return 'st';
                case 2: return 'nd';
                case 3: return 'rd';
                default: return 'th';
            }
        };

        return `${day}${getSuffix(day)} ${month}, ${year}`;
    };

    const formatKenyanNumber = (number) => {
        if (!number || number.length !== 10 || !number.startsWith("0")) return number;
        const cleaned = number.slice(1);
        return `+ (254) ${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
    };

    return (
        <div className="relative bg-white shadow-md rounded-b-xl">
            <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/images/white-tesla.jpg')" }} />
            <div className="absolute top-28 left-1/2 transform -translate-x-1/2">
                <img src={seller?.image || fallbackImage} alt={seller?.name} className="w-36 h-36 rounded-full shadow-lg object-cover" />
            </div>
            <div className="mt-20 items-center p-6">
                <h1 className="text-2xl font-bold text-gray-800 uppercase text-center">{seller?.name}</h1>
                <div className="flex justify-center gap-4 mt-2 text-gray-500 text-sm">
                    <div className="flex items-center gap-1">
                        <FaUserClock className="text-red-500" />
                        <span>Joined {formatDate(seller?.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <FaMapMarkerAlt className="text-red-500" />
                        <span>{seller?.shopInfo?.[0]?.building}, {seller?.shopInfo?.[0]?.yardLocation}, {seller?.shopInfo?.[0]?.county}</span>
                    </div>
                </div>
                <div className='flex flex-row items-center justify-center mt-6 gap-4'>
                    <Link to={seller?.facebook} className='p-2 text-gray-600 border border-gray-300 rounded-full transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-lg hover:ring-2 hover:ring-red-200 hover:border-red-500 hover:text-red-500' >
                        <FaFacebook size={28} />
                    </Link>
                    <Link to={seller?.twitter} className='p-2 text-gray-600 border border-gray-300 rounded-full transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-lg hover:ring-2 hover:ring-red-200 hover:border-red-500 hover:text-red-500'>
                        <FaXTwitter size={28} />
                    </Link>
                    <Link to={seller?.instagram} className='p-2 text-gray-600 border border-gray-300 rounded-full transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-lg hover:ring-2 hover:ring-red-200 hover:border-red-500 hover:text-red-500'>
                        <FaInstagram size={28} />
                    </Link>
                    <Link to={seller?.youtube} className='p-2 text-gray-600 border border-gray-300 rounded-full transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-lg hover:ring-2 hover:ring-red-200 hover:border-red-500 hover:text-red-500'>
                        <FaYoutube size={28} />
                    </Link>
                    <Link to={seller?.titok} className='p-2 text-gray-600 border border-gray-300 rounded-full transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-lg hover:ring-2 hover:ring-red-200 hover:border-red-500 hover:text-red-500'>
                        <FaTiktok size={28} />
                    </Link>
                    <Link to={seller?.linkedin} className='p-2 text-gray-600 border border-gray-300 rounded-full transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-lg hover:ring-2 hover:ring-red-200 hover:border-red-500 hover:text-red-500'>
                        <FaLinkedin size={28} />
                    </Link>
                </div>
                <div className="flex flex-wrap gap-4 justify-center mt-8">
                    <Link to={`tel:+254${seller?.shopInfo?.[0]?.officeNumber?.slice(1)}`} className="flex w-full md:w-auto items-center gap-4 border border-gray-200 rounded-xl px-6 py-4 shadow-sm bg-white hover:shadow-lg transition-all duration-300">
                        <div className="w-10 h-10 flex items-center justify-center border border-blue-100 rounded-full">
                            <FaPhoneAlt className="text-blue-900" />
                        </div>
                        <p className="text-blue-900 font-semibold text-lg">{formatKenyanNumber(seller?.shopInfo?.[0]?.officeNumber)}</p>
                    </Link>

                    <Link to={`/dashboard/chat/${seller?.slug}`} className="flex w-full md:w-auto items-center gap-4 border border-gray-200 rounded-xl px-6 py-4 shadow-sm bg-white hover:shadow-lg transition-all duration-300">
                        <div className="w-10 h-10 flex items-center justify-center border border-blue-100 rounded-full">
                            <IoMdChatbubbles className="text-blue-900" />
                        </div>
                        <p className="text-blue-900 font-semibold text-lg">Chat The Seller</p>
                    </Link>
                    <Link to={`https://wa.me/254${seller?.shopInfo?.[0]?.officeNumber?.slice(1)}`} target="_blank" rel="noopener noreferrer" className="flex w-full md:w-auto items-center gap-4 border border-gray-200 rounded-xl px-6 py-4 shadow-sm bg-white hover:shadow-lg transition-all duration-300">
                        <div className="w-10 h-10 flex items-center justify-center border border-blue-100 rounded-full">
                            <FaWhatsapp className="text-blue-900" />
                        </div>
                        <p className="text-blue-900 font-semibold text-lg">Chat via WhatsApp</p>
                    </Link>
                </div>
                <div className="w-full xl:w-[80%] p-4 mt-6 mx-auto">
                    <div className="flex flex-col lg:flex-row justify-between items-center mb-6">
                        <h2 className="font-bold text-gray-900">
                            <span className="text-red-500">
                                {seller?.shopInfo?.[0]?.yardTitle || "This seller"}
                            </span>{" "}
                            has {listings?.length || 0} listing
                            {listings?.length === 1 ? "" : "s"}
                        </h2>

                        {seller?.sellerType === "both" && (
                            <Link
                                to={`/seller/${seller.slug}/product-ads`}
                                className="inline-flex gap-2 items-center justify-center px-4 py-2 rounded-md bg-green-600 text-white text-sm font-medium hover:bg-green-700 hover:scale-105 transition-all duration-300 ease-in-out shadow-sm hover:shadow-md"
                            >
                                View Products
                                <FaExternalLinkAlt className="text-xs" />
                            </Link>
                        )}
                    </div>

                    <ListingCards listings={listings} />
                </div>
            </div>
        </div>
    );
};

export default SellerListing
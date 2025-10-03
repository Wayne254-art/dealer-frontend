import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { get_seller_product_ads } from '../store/reducers/home.reducers'
import fallbackImage from '../assets/seller.png';
import { IoMdChatbubbles } from "react-icons/io";
import { FaExternalLinkAlt, FaMapMarkerAlt, FaPhoneAlt, FaUserClock } from 'react-icons/fa';
import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaWhatsapp, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import Ratings from '../components/Ratings';
import { MdShoppingCart } from 'react-icons/md';
import { add_to_cart, messageClear } from '../store/reducers/cart.reducer';
import toast from 'react-hot-toast';

const ProductAds = () => {
    const { slug } = useParams()
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { userInfo } = useSelector(state => state.auth)
    const { successMessage, errorMessage } = useSelector(state => state.cart)
    const { products, seller } = useSelector(state => state.home)

    useEffect(() => {
        dispatch(get_seller_product_ads(slug))
    }, [slug, dispatch])

    const add_cart = (e, id) => {
        e.stopPropagation();
        if (userInfo) {
            dispatch(add_to_cart({
                userId: userInfo.id,
                quantity: 1,
                productId: id
            }))
        } else {
            navigate('/login')
        }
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
    }, [errorMessage, successMessage, dispatch])

    const handleCardClick = (slug) => {
        navigate(`/product/details/${slug}`);
    }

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
        <div className="relative shadow-sm">
            <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/images/white-tesla.jpg')" }} />
            <div className="absolute top-28 left-1/2 transform -translate-x-1/2">
                <img src={seller?.Image || fallbackImage} alt={seller?.name} className="w-36 h-36 rounded-full shadow-lg object-cover" />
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
                <div className='w-full xl:w-[80%] p-4 mt-6 mx-auto'>
                    <div className="flex flex-col lg:flex-row justify-between items-center mb-6">
                        <h2 className='text-center mb-6 font-bold text-gray-900'>
                            <span className='text-red-500'>{seller?.shopInfo?.[0]?.yardTitle || 'This seller'}</span> has {products?.length || 0} product{products?.length === 1 ? '' : 's'}
                        </h2>
                        {seller?.sellerType === "both" && (
                            <Link
                                to={`/seller/${seller.slug}/listing-ads`}
                                className="inline-flex gap-2 items-center justify-center px-4 py-2 rounded-md bg-green-600 text-white text-sm font-medium hover:bg-green-700 hover:scale-105 transition-all duration-300 ease-in-out shadow-sm hover:shadow-md"
                            >
                                View Listings
                                <FaExternalLinkAlt className="text-xs" />
                            </Link>
                        )}
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6'>
                        {
                            products.map((p, i) => (
                                <div key={i} onClick={() => handleCardClick(p.slug)} className="cursor-pointer flex flex-col justify-start items-start transition-all duration-1000 hover:shadow-md hover:-translate-y-2 hover:bg-blue-100 w-full gap-4 bg-white rounded-md">
                                    <div className="w-full h-64 overflow-hidden rounded-t-lg">
                                        <img className='h-[240px] md:h-[270px] rounded-md lg:h-[300px] xs:h-[170px] w-full object-cover' src={p.images[0]} alt={p.name} />
                                    </div>
                                    <div className="w-full p-4 flex flex-col gap-1">
                                        <h2 className="text-lg font-semibold text-gray-800 truncate" title={p.title}>{p.title}</h2>
                                        <div className="text-sm text-gray-500 line-through">Ksh. {p.price.toLocaleString()}</div>
                                        <div className='flex items-center justify-between'>
                                            <div className="text-lg font-bold text-green-600">Ksh. {((p?.price ?? 0) - Math.floor(((p?.price ?? 0) * (p?.discount ?? 0)) / 100)).toLocaleString()}</div>
                                            <div className="flex items-center mt-1">
                                                <Ratings ratings={p.rating} />
                                            </div>
                                        </div>
                                        <button onClick={(e) => add_cart(e, p.productId)} className="mt-2 bg-red-400 hover:bg-red-500 text-white font-bold text-sm px-4 py-2 rounded flex items-center gap-2 justify-center transition-all cursor-pointer">
                                            ADD TO CART
                                            <MdShoppingCart size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductAds
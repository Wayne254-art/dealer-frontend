import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { get_listing_details } from '../store/reducers/home.reducers'
import { AnimatePresence, motion } from 'framer-motion'
import { MdBusiness, MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md"
import { FaFacebook, FaFilePdf, FaXTwitter, FaFileWord, FaFileExcel, FaFile } from 'react-icons/fa6'
import { IoMdCall } from "react-icons/io"
import { IoLogoWhatsapp } from "react-icons/io5"
import { RiMessage2Fill } from "react-icons/ri"
import { TiInputChecked } from 'react-icons/ti'
import { FaFileArchive, FaImages, FaRegStar } from 'react-icons/fa'
import ferrari from '../assets/ferrari.png'
import { PropagateLoader } from 'react-spinners'
import { overrideStyle } from '../utils/utils'
import { NavLink } from 'react-router-dom'
import fallbackImage from '../assets/seller.png';
import { create_listing_lead } from '../store/reducers/listing.reducer'
import { BsClockHistory } from 'react-icons/bs'
import { LuMailCheck } from 'react-icons/lu'
import { FcAdvertising, FcBusinessman } from 'react-icons/fc'

const ListingDetails = () => {
    const { slug } = useParams()
    const dispatch = useDispatch()
    const { listing, relatedListings, moreListings } = useSelector(state => state.home)

    const [startIndex, setStartIndex] = useState(1)
    const [selectedImage, setSelectedImage] = useState(null)
    const navigate = useNavigate()

    const convertToEmbedUrl = (url) => {
        if (!url) return "";

        const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/;
        const youtubeMatch = url.match(youtubeRegex);
        if (youtubeMatch) {
            return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
        }

        const vimeoRegex = /vimeo\.com\/(\d+)/;
        const vimeoMatch = url.match(vimeoRegex);
        if (vimeoMatch) {
            return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
        }

        return url;
    }

    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(4);

    useEffect(() => {
        const updateItemsPerPage = () => {
            if (window.innerWidth < 640) {
                setItemsPerPage(1)
            } else if (window.innerWidth < 1080) {
                setItemsPerPage(2)
            } else {
                setItemsPerPage(4)
            }
        };

        updateItemsPerPage();
        window.addEventListener('resize', updateItemsPerPage);
        return () => window.removeEventListener('resize', updateItemsPerPage);
    }, []);

    const totalItems = moreListings.length;
    const maxIndex = Math.ceil(totalItems / itemsPerPage) - 1;

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex < maxIndex ? prevIndex + 1 : prevIndex));
    }

    const handlePrev = () => {
        setCurrentIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : prevIndex));
    }

    const [currentRelatedIndex, setCurrentRelatedIndex] = useState(0);
    const [relatedItemsPerPage, setRelatedItemsPerPage] = useState(4);

    useEffect(() => {
        const updateRelatedItemsPerPage = () => {
            if (window.innerWidth < 640) {
                setRelatedItemsPerPage(1)
            } else if (window.innerWidth < 1080) {
                setRelatedItemsPerPage(2)
            } else {
                setRelatedItemsPerPage(4)
            }
        };

        updateRelatedItemsPerPage();
        window.addEventListener('resize', updateRelatedItemsPerPage);
        return () => window.removeEventListener('resize', updateRelatedItemsPerPage);
    }, []);

    const totalRelatedItems = relatedListings.length;
    const maxRelatedIndex = Math.ceil(totalRelatedItems / relatedItemsPerPage) - 1;

    const handleRelatedNext = () => {
        setCurrentRelatedIndex((prevIndex) => (prevIndex < maxIndex ? prevIndex + 1 : prevIndex));
    };

    const handleRelatedPrev = () => {
        setCurrentRelatedIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : prevIndex));
    };

    useEffect(() => {
        if (selectedImage) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "auto"
        }

        return () => {
            document.body.style.overflow = "auto"
        }
    }, [selectedImage])

    useEffect(() => {
        dispatch(get_listing_details(slug))
    }, [slug, dispatch])

    if (!listing || !listing.images) {
        return <div className='min-h-screen flex items-center justify-center'>
            <PropagateLoader color="#EF4444" cssOverride={overrideStyle} />
        </div>
    }

    const imagesToShow = listing.images.slice(startIndex, startIndex + 4)

    const nextImages = () => {
        if (startIndex + 4 < listing.images.length) {
            setStartIndex(prev => prev + 1)
        }
    }

    const prevImages = () => {
        if (startIndex > 1) {
            setStartIndex(prev => prev - 1)
        }
    }

    const handleCardClick = (slug) => {
        navigate(`/listing/details/${slug}`);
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

    return (
        <div className='w-full flex justify-center'>
            <div className='w-[100%] xl:w-[90%] mx-auto p-4'>
                <div className='hidden lg:flex flex-row items-center justify-between mx-4 gap-2 mb-3 mt-2'>
                    <div className='flex flex-row items-center truncate'>
                        <Link to='/' className='text-gray-400 hover:cursor-pointer hover:text-gray-900'>Home</Link>
                        <span className='text-gray-400'><MdOutlineKeyboardArrowRight /></span>
                        <Link to='' className='text-gray-400 hover:cursor-pointer hover:text-gray-900 truncate'>{listing.make}</Link>
                        <span className='text-gray-400'><MdOutlineKeyboardArrowRight /></span>
                        <Link to='' className='text-gray-400 hover:cursor-pointer hover:text-gray-900 truncate'>{listing.model}</Link>
                        <span className='text-gray-400'><MdOutlineKeyboardArrowRight /></span>
                        <div className='text-red-500'><span className='capitalize'>{listing.make} {listing.model}</span> {listing.doors}-door {listing.type} {listing.color}</div>
                    </div>
                    <div className='flex flex-row gap-2'>
                        <Link to='' className='px-4 py-1 bg-blue-500 text-slate-50 rounded-md flex flex-row items-center gap-2 capitalize'><FaFacebook /> Share</Link>
                        <Link to='' className='px-4 py-1 bg-gray-900 text-slate-50 rounded-md flex flex-row items-center gap-2 capitalize'><FaXTwitter />Tweet</Link>
                    </div>
                </div>
                <h1 className='mx-4 text-lg font-semibold truncate w-full'>
                    <span className='capitalize'>{listing.make} {listing.model}</span> {listing.doors}-door {listing.type} {listing.color}
                </h1>
                <div className='flex items-center justify-between mx-4 mt-2'>
                    <p className="text-gray-600 capitalize hidden lg:flex">
                        <span className='lowercase'>{listing.mileage.toLocaleString()} kms</span>
                        <span className='text-red-500 mx-2'>•</span> {listing.type}
                        <span className='text-red-500 mx-2'>•</span> {listing.transmission}
                    </p>
                    <h1 className='font-bold text-2xl text-red-500'>Ksh.{listing.price.toLocaleString()}</h1>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                    <div>
                        <img src={listing.images[0]} alt={listing.slug} onClick={() => setSelectedImage(listing.images[0])} className='w-full h-[50] lg:h-[600px] object-cover rounded-lg lg:rounded-l-lg cursor-pointer' />
                    </div>
                    <div className='relative'>
                        <motion.div key={startIndex} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4, ease: "easeOut" }} className='grid grid-cols-2 gap-3'>
                            {imagesToShow.map((img, i) => (
                                <img key={i} src={img} alt={listing.slug} onClick={() => setSelectedImage(img)} className='w-full h-[50] lg:h-[294px] object-cover rounded-lg lg:rounded-r-lg cursor-pointer' />
                            ))}
                        </motion.div>
                        {listing.images.length > 5 && (
                            <div className="absolute top-1/2 transform -translate-y-1/2 w-full flex justify-between px-2">
                                <div className="flex justify-center items-center">
                                    <button className={`p-2 w-10 h-10 flex justify-center items-center bg-gray-800 text-white rounded-full ${startIndex === 1 ? 'opacity-50 cursor-not-allowed hidden' : 'hover:bg-gray-700'}`} onClick={prevImages} disabled={startIndex === 1} > <MdOutlineKeyboardArrowLeft size={32} /> </button>
                                </div>
                                <div className="flex justify-center items-center">
                                    <button className={`p-2 w-10 h-10 flex justify-center items-center bg-gray-800 text-white rounded-full ${startIndex + 4 >= listing.images.length ? 'opacity-50 cursor-not-allowed hidden' : 'hover:bg-gray-700'}`} onClick={nextImages} disabled={startIndex + 4 >= listing.images.length} > <MdOutlineKeyboardArrowRight size={32} /> </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-[9999]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedImage(null)}
                        >
                            <motion.img
                                src={selectedImage}
                                alt="Zoomed Image"
                                className="w-[80%] lg:w-[60%] md:w-[55%] h-[90%] rounded-lg shadow-xl cursor-pointer object-contain"
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
                <div className='hidden lg:grid grid-cols-7 w-full mx-auto text-center items-center justify-center mt-6'>
                    <div className='flex flex-col border-r-2 border-gray-400 capitalize gap-1'>
                        <span className='text-lg font-semibold'>condition</span>
                        <span>{listing.condition}</span>
                    </div>
                    <div className='flex flex-col border-r-2 border-gray-400 capitalize gap-1'>
                        <span className='text-lg font-semibold'>drive type</span>
                        <span className='uppercase'>{listing.drivetype}</span>
                    </div>
                    <div className='flex flex-col border-r-2 border-gray-400 capitalize gap-1'>
                        <span className='text-lg font-semibold'>fuel type</span>
                        <span>{listing.fueltype}</span>
                    </div>
                    <div className='flex flex-col border-r-2 border-gray-400 capitalize gap-1'>
                        <span className='text-lg font-semibold'>doors</span>
                        <span className='lowercase'>{listing.doors}-door</span>
                    </div>
                    <div className='flex flex-col border-r-2 border-gray-400 capitalize gap-1'>
                        <span className='text-lg font-semibold'>cylinders</span>
                        <span>{listing.cylinders}</span>
                    </div>
                    <div className='flex flex-col border-r-2 border-gray-400 capitalize gap-1'>
                        <span className='text-lg font-semibold'>transmission</span>
                        <span>{listing.transmission}</span>
                    </div>
                    <div className='flex flex-col capitalize gap-1'>
                        <span className='text-lg font-semibold'>color</span>
                        <span>{listing.color}</span>
                    </div>
                </div>
                <div className='border-2 border-gray-400 w-full my-4' />
                <div>
                    <h1 className='capitalize font-bold text-2xl text-gray-900'>description</h1>
                    <p className='font-medium'>{listing.description}</p>
                </div>
                <div className='grid grid-cols-1 lg:grid-cols-2 mt-8'>
                    <div className='mx-4 flex flex-col gap-3'>
                        <div>
                            <h1 className='font-bold text-2xl text-gray-900 capitalize my-2'>comfort features</h1>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                                {listing.comfortfeatures.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <span className="text-red-500 text-xl"><TiInputChecked /></span>
                                        <span className="text-gray-800 capitalize">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h1 className='font-bold text-2xl text-gray-900 capitalize my-2'>safety features</h1>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                                {listing.safetyfeatures.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <span className="text-red-500 text-xl"><TiInputChecked /></span>
                                        <span className="text-gray-800 capitalize">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="w-full flex justify-center mt-6">
                            {listing.videolink ? (
                                <iframe
                                    width="560"
                                    height="315"
                                    src={convertToEmbedUrl(listing.videolink)}
                                    title={listing.slug}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                    className="rounded-lg shadow-lg"
                                />
                            ) : (
                                <p className="text-gray-500 text-center">No video available</p>
                            )}
                        </div>
                        <div className='w-full grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 mt-8 gap-4 text-center place-items-center bg-[#f2f5fb] py-4 rounded-lg'>
                            <div>
                                <h1 className='font-bold text-gray-900 text-xl my-2'>Listing history</h1>
                                <div className='py-2 px-6 my-2 border border-red-500 bg-red-200 rounded-lg text-red-500 hover:text-slate-50 hover:bg-red-500 cursor-pointer'>
                                    Download history
                                </div>
                            </div>
                            <div>
                                <p className="max-w-lg">
                                    Before you buy a car, check its <span className="font-semibold text-red-500 hover:underline hover:cursor-pointer">history</span> for free and make a confident choice.
                                </p>
                            </div>
                            <div className='hidden xl:flex'>
                                <img src={ferrari} alt='details-image' className="w-full max-w-xl object-contain" />
                            </div>
                        </div>
                        <div className="w-full p-4 my-6">
                            <h2 className="text-lg font-semibold">Attachments</h2>
                            <div className="mt-3 space-y-3">
                                {listing.documents.length > 0 ? (
                                    listing.documents.map((doc, index) => {
                                        const fileName = doc.split("/").pop()
                                        const extension = fileName.split(".").pop().toLowerCase()
                                        const getFileIcon = () => {
                                            switch (extension) {
                                                case "pdf":
                                                    return <FaFilePdf className="text-red-500 text-2xl" />;
                                                case "doc":
                                                case "docx":
                                                    return <FaFileWord className="text-blue-500 text-2xl" />;
                                                case "xls":
                                                case "xlsx":
                                                    return <FaFileExcel className="text-green-500 text-2xl" />;
                                                case "zip":
                                                case "rar":
                                                    return <FaFileArchive className="text-gray-500 text-2xl" />;
                                                default:
                                                    return <FaFile className="text-gray-400 text-2xl" />;
                                            }
                                        }

                                        return (
                                            <div key={index} className="flex items-center space-x-3">
                                                {getFileIcon()}
                                                <a href={doc} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-red-500 hover:underline truncate"> {fileName} </a>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <p className="text-gray-500">No attachments available.</p>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className='flex items-center justify-center'>
                        <div className='flex flex-col gap-3 mx-4'>
                            <div className='flex items-center justify-between'>
                                <button className='flex flex-row items-center text-red-500 gap-2'><FaRegStar size={28} /> <span className='font-bold text-lg'>Add to Favorite</span> </button>
                                <h1 className='font-bold text-xl text-red-500'>Ksh.{listing.price.toLocaleString()}</h1>
                            </div>
                            <div className='bg-[#f2f5fb] rounded-lg'>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>Make</span>
                                    <span className='capitalize'>{listing.make}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>Model</span>
                                    <span className='capitalize'>{listing.model}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>Color</span>
                                    <span className='capitalize'>{listing.color}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>year</span>
                                    <span>{listing.year}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>condition</span>
                                    <span className='capitalize'>{listing.condition}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>drive type</span>
                                    <span className='uppercase'>{listing.drivetype}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>transmission</span>
                                    <span className='capitalize'>{listing.transmission}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>fuel type</span>
                                    <span className='capitalize'>{listing.fueltype}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>horse power</span>
                                    <span className='capitalize'>{listing.horsepower} hp</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>torque</span>
                                    <span>{listing.torque}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>mileage</span>
                                    <span className='lowercase'>{listing.mileage.toLocaleString()} kms</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>engine size</span>
                                    <span className='capitalize'>{listing.enginesize.toFixed(1)} cc</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg capitalize'>cylinders</span>
                                    <span>{listing.cylinders}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg uppercase'>vin</span>
                                    <span className='uppercase'>{listing.vin}</span>
                                </div>
                                <div className='flex items-center justify-between mx-8 my-4'>
                                    <span className='text-gray-900 font-semibold text-lg'>Availability</span>
                                    <span className='capitalize'>{listing.availability}</span>
                                </div>
                            </div>
                            <div className='max-w-xl flex flex-col gap-2'>
                                <a
                                    href='tel:254799703637'
                                    onClick={() =>
                                        dispatch(
                                            create_listing_lead({
                                                listing_id: listing.listingId,
                                                seller_id: listing.sellerId,
                                                lead_type: 'call',
                                            })
                                        )
                                    }
                                    className='flex flex-row gap-3 items-center my-2 border-2 border-red-500 rounded-lg py-2 justify-center text-gray-900 hover:text-red-500 bg-slate-50 hover:bg-red-200 cursor-pointer'
                                ><span className='text-red-500'>
                                        <IoMdCall size={24} />
                                    </span> (254) 799-703-637
                                </a>
                                <a
                                    href='https://wa.me/254799703637'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    onClick={() =>
                                        dispatch(
                                            create_listing_lead({
                                                listing_id: listing.listingId,
                                                seller_id: listing.sellerId,
                                                lead_type: 'whatsapp',
                                            })
                                        )
                                    }
                                    className='flex flex-row gap-3 items-center my-2 border-2 border-green-500 rounded-lg py-2 justify-center text-slate-50 bg-green-500 cursor-pointer'
                                >
                                    <IoLogoWhatsapp size={24} />
                                    Chat via WhatsApp
                                </a>
                                <Link
                                    to={`/dashboard/chat/${listing.sellerId}`}
                                    onClick={() =>
                                        dispatch(
                                            create_listing_lead({
                                                listing_id: listing.listingId,
                                                seller_id: listing.sellerId,
                                                lead_type: 'chat',
                                            })
                                        )
                                    }
                                    className='flex flex-row gap-3 items-center my-2 border-2 border-red-500 rounded-lg py-2 justify-center text-slate-50 bg-red-500 cursor-pointer'>
                                    <RiMessage2Fill size={24} />
                                    Send message
                                </Link>
                            </div>
                            <div className='flex items-center justify-center max-w-xl my-4'>
                                <div className='flex flex-row gap-2'>
                                    <Link to='' className='px-4 py-1 bg-blue-500 text-slate-50 rounded-md flex flex-row items-center gap-2 capitalize'><FaFacebook /> Share</Link>
                                    <Link to='' className='px-4 py-1 bg-gray-900 text-slate-50 rounded-md flex flex-row items-center gap-2 capitalize'><FaXTwitter />Tweet</Link>
                                </div>
                            </div>
                            <div className="flex items-center justify-center">
                                <div className="w-full rounded-2xl overflow-hidden transition duration-300">
                                    {listing?.Seller && (
                                        <div>
                                            <div className="p-2 flex w-full gap-4 items-center border-b">
                                                <img
                                                    src={listing.Seller.Image || fallbackImage}
                                                    alt={listing.Seller.name}
                                                    className="w-24 h-24 object-cover rounded-full shadow-md"
                                                />

                                                <div className="flex flex-col justify-center space-y-1">
                                                    <div className='flex xl:flex-row flex-col gap-4 xl:items-center items-start'>
                                                        <h2 className="text-lg font-bold text-gray-900 uppercase">
                                                            {listing.Seller.name || "Unknown Seller"}
                                                        </h2>
                                                        <p className="flex flex-row items-center gap-1 text-sm text-gray-500">
                                                            <BsClockHistory /> Joined {formatDate(listing.Seller.createdAt)}
                                                        </p>
                                                    </div>
                                                    <div className='flex xl:flex-row flex-col gap-4 xl:items-center items-start'>
                                                        <p className="flex flex-row items-center gap-1 text-sm text-gray-500">
                                                            <LuMailCheck />{listing.Seller.email}
                                                        </p>
                                                        <p className="text-sm text-gray-500 flex items-center gap-1">
                                                            {listing.Seller.accountType === 'business' ? (
                                                                <>
                                                                    <MdBusiness className="text-base" />
                                                                    Registered Business
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <FcBusinessman className="text-base" />
                                                                    Private Seller
                                                                </>
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            {listing.Seller?.shopInfo?.length > 0 && (
                                                <div className="flex flex-col justify-between">
                                                    <div className="mt-2 bg-gray-100 p-4 rounded-sm shadow-sm">
                                                        <h3 className="text-lg font-semibold text-gray-800 mb-2">🏪 Business Info</h3>
                                                        <ul className="text-sm text-gray-700 space-y-1">
                                                            <li><strong>Title:</strong> {listing.Seller.shopInfo[0].yardTitle}</li>
                                                            <li>
                                                                <strong>Location:</strong> {listing.Seller.shopInfo[0].yardLocation}, {listing.Seller.shopInfo[0].county}
                                                            </li>
                                                            <li><strong>Building:</strong> {listing.Seller.shopInfo[0].building}</li>
                                                            <li><strong>Office Number:</strong> {listing.Seller.shopInfo[0].officeNumber}</li>
                                                        </ul>
                                                    </div>

                                                    <NavLink
                                                        to={`/seller/${listing.Seller.slug}/listing-ads`}
                                                        className="flex flex-row items-center gap-1 text-red-500 text-sm font-semibold hover:underline mt-2"
                                                    >
                                                        <FcAdvertising size={26} /> View all ads related to seller
                                                    </NavLink>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='my-4 mt-6'>
                    <h2 className='text-xl font-bold mb-4 capitalize'>Related Listings</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 overflow-hidden relative">
                        <AnimatePresence mode="wait">
                            {
                                relatedListings
                                    .slice(currentRelatedIndex * relatedItemsPerPage, (currentRelatedIndex + 1) * relatedItemsPerPage)
                                    .map((l, i) => (
                                        <motion.div
                                            key={i}
                                            onClick={() => handleCardClick(l.slug)}
                                            className='relative bg-gray-900 text-white rounded-lg overflow-hidden shadow-lg group hover:cursor-pointer'
                                            initial={{ opacity: 0, x: 50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -50 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <div className="relative overflow-hidden">
                                                <img src={l.images[0]} alt={l.slug} className="w-full h-[250px] object-cover opacity-55 transition-transform duration-[1200ms] ease-in-out group-hover:scale-110" />
                                                <div className="absolute bottom-2 left-0 w-full flex items-center justify-between px-6 text-slate-50">
                                                    <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 hover:text-gray-900 z-[999] text-2xl"><FaRegStar /></button>
                                                    <button className="flex flex-row items-center gap-2 text-gray-300 z-[999] text-2xl">
                                                        <FaImages />
                                                        <span className="text-xl font-bold">{l.images.length}</span>
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="py-4 px-6">
                                                <h2 className="text-lg font-semibold text-gray-100 truncate w-full">
                                                    {l.make} {l.model}
                                                    <span className="lowercase"> {l.doors}-door {l.type} {l.color}</span>
                                                </h2>
                                                <p className="text-lg font-bold text-slate-100">
                                                    Ksh.{l.price.toLocaleString()}
                                                </p>
                                                <div className="border border-gray-500 w-full my-2" />
                                                <div className="flex items-center gap-4 text-sm text-gray-300 mt-2">
                                                    <span className="py-1 px-3 bg-red-500 text-white text-md rounded-md">{l.year}</span>
                                                    <span className="">{l.mileage.toLocaleString()} kms</span>
                                                    <span className="capitalize">{l.transmission}</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                            }
                        </AnimatePresence>
                    </div>
                    <div className='flex items-center mt-6 justify-center'>
                        <div className='flex flex-row gap-4 items-center'>
                            <button onClick={handleRelatedPrev} disabled={currentRelatedIndex === 0} className={`shadow-lg bg-gray-200 rounded-full p-2 hover:bg-gray-300 ${currentRelatedIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                <MdOutlineKeyboardArrowLeft size={28} />
                            </button>
                            <button onClick={handleRelatedNext} disabled={currentRelatedIndex === maxRelatedIndex} className={`shadow-lg bg-gray-200 rounded-full p-2 hover:bg-gray-300 ${currentRelatedIndex === maxRelatedIndex ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                <MdOutlineKeyboardArrowRight size={28} />
                            </button>
                        </div>
                    </div>
                </div>
                <div className='my-4 mt-6'>
                    <h2 className='text-xl font-bold mb-4 capitalize'>listings posted by seller</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 overflow-hidden relative">
                        <AnimatePresence mode="wait">
                            {
                                moreListings
                                    .slice(currentIndex * itemsPerPage, (currentIndex + 1) * itemsPerPage)
                                    .map((l, i) => (
                                        <motion.div
                                            key={i}
                                            onClick={() => handleCardClick(l.slug)}
                                            className='relative bg-gray-900 text-white rounded-lg overflow-hidden shadow-lg group hover:cursor-pointer'
                                            initial={{ opacity: 0, x: 50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -50 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <div className="relative overflow-hidden">
                                                <img src={l.images[0]} alt={l.slug} className="w-full h-[250px] object-cover opacity-55 transition-transform duration-[1200ms] ease-in-out group-hover:scale-110" />
                                                <div className="absolute bottom-2 left-0 w-full flex items-center justify-between px-6 text-slate-50">
                                                    <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 hover:text-gray-900 z-[999] text-2xl"><FaRegStar /></button>
                                                    <button className="flex flex-row items-center gap-2 text-gray-300 z-[999] text-2xl">
                                                        <FaImages />
                                                        <span className="text-xl font-bold">{l.images.length}</span>
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="py-4 px-6">
                                                <h2 className="text-lg font-semibold text-gray-100 truncate w-full">
                                                    {l.make} {l.model}
                                                    <span className="lowercase"> {l.doors}-door {l.type} {l.color}</span>
                                                </h2>
                                                <p className="text-lg font-bold text-slate-100">
                                                    Ksh.{l.price.toLocaleString()}
                                                </p>
                                                <div className="border border-gray-500 w-full my-2" />
                                                <div className="flex items-center gap-4 text-sm text-gray-300 mt-2">
                                                    <span className="py-1 px-3 bg-red-500 text-white text-md rounded-md">{l.year}</span>
                                                    <span className="">{l.mileage.toLocaleString()} kms</span>
                                                    <span className="capitalize">{l.transmission}</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                            }
                        </AnimatePresence>
                    </div>
                    <div className='flex items-center mt-6 justify-center'>
                        <div className='flex flex-row gap-4 items-center'>
                            <button onClick={handlePrev} disabled={currentIndex === 0} className={`shadow-lg bg-gray-200 rounded-full p-2 hover:bg-gray-300 ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                <MdOutlineKeyboardArrowLeft size={28} />
                            </button>
                            <button onClick={handleNext} disabled={currentIndex === maxIndex} className={`shadow-lg bg-gray-200 rounded-full p-2 hover:bg-gray-300 ${currentIndex === maxIndex ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                <MdOutlineKeyboardArrowRight size={28} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ListingDetails

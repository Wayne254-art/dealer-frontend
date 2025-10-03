import React, { useEffect, useState } from "react";
import { FaFacebook, FaImages, FaInstagram, FaRegStar } from "react-icons/fa"
import { FaStar, FaXTwitter } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { add_to_favorite } from "../../store/reducers/listing.reducer";

const FeaturedListings = ({ listings }) => {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { userInfo } = useSelector(state => state.auth)
    const { favorite } = useSelector(state => state.listing)
    const [localFavorites, setLocalFavorites] = useState([]);

    const handleCardClick = (slug) => {
        navigate(`/listing/details/${slug}`);
    };

    useEffect(() => {
        setLocalFavorites(favorite.map(f => f.listingId));
    }, [favorite]);

    const toggleFavorite = async (l) => {
        const isAlreadyFavorite = localFavorites.includes(l.listingId);

        setLocalFavorites(prev =>
            isAlreadyFavorite
                ? prev.filter(id => id !== l.listingId)
                : [...prev, l.listingId]
        );

        await dispatch(add_to_favorite({
            customerId: userInfo.id,
            listingId: l.listingId,
            title: l.title,
            slug: l.slug,
            image: l.images[0],
            availability: l.availability,
            price: l.price,
            rating: l.rating
        }));
    };

    return (
        <>
            <div className="bg-white w-full flex justify-center py-8">
                <div className="w-[90%] mx-auto px-6">
                    <div className="hidden md:flex items-center justify-between mb-6 max-w-7xl mx-auto px-4 w-full">
                        {/* Left: Heading Text */}
                        <div className="flex flex-col gap-2">
                            <p className="text-gray-600 text-md">Top Rated Vehicles</p>
                            <h1 className="text-2xl font-bold text-gray-900">Premium Selections</h1>
                        </div>

                        {/* Right: Social Icons */}
                        <div className="flex items-center gap-3">
                            <span className="font-semibold text-lg text-gray-800">Follow Us:</span>
                            <div className="flex items-center gap-3">
                                {[
                                    { icon: <FaFacebook size={26} />, color: "hover:text-[#1877F2] hover:cursor-pointer hover:bg-[#E7F3FF]" },
                                    { icon: <FaInstagram size={26} />, color: "hover:text-[#E4405F] hover:cursor-pointer hover:bg-[#FDE2E4]" },
                                    { icon: <FaXTwitter size={26} />, color: "hover:text-black hover:cursor-pointer hover:bg-gray-200" }
                                ].map((social, index) => (
                                    <span key={index} className={`rounded-full shadow-lg p-2 transition-all duration-300 ${social.color} bg-gray-100`}>
                                        {social.icon}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center">
                        <div className="hidden lg:grid grid-cols-2 gap-6 max-w-7xl">
                            {listings.slice(0, 1).map((l, i) => {
                                const isFavorite = localFavorites.includes(l.listingId);

                                return (
                                    <div key={i} onClick={() => handleCardClick(l.slug)} className="relative bg-gray-900 text-white rounded-lg overflow-hidden shadow-lg group hover:cursor-pointer" >
                                        <div className="relative overflow-hidden">
                                            <div className="absolute top-2 left-2 bg-gradient-to-r from-green-500 via-green-700 to-lime-700 text-white text-md sm:text-sm font-bold px-2 py-1 rounded shadow-lg z-10 animate-pulse">
                                                Premium Pick
                                            </div>
                                            <img src={l.images[0]} alt={l.title} className="w-full h-[450px] object-cover opacity-55 transition-transform duration-[1200ms] ease-in-out group-hover:scale-110" />
                                            <div className="absolute bottom-2 left-0 w-full flex items-center justify-between px-6 text-slate-50">
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); toggleFavorite(l); }}
                                                    className={`w-10 h-10 flex items-center justify-center z-[899] text-2xl ${isFavorite ? "text-red-500" : "text-gray-500"}`}
                                                >
                                                    {isFavorite ? <FaStar /> : <FaRegStar />}
                                                </button>
                                                <button onClick={(e) => e.stopPropagation()} className="flex flex-row items-center gap-2 text-gray-300 z-[999] text-2xl">
                                                    <FaImages />
                                                    <span className="text-xl font-bold">{l.images.length}</span>
                                                </button>
                                            </div>
                                        </div>
                                        <div className="py-4 px-8">
                                            <h2 className="text-xl font-semibold capitalize text-gray-100">
                                                {l.make} {l.model}
                                                <span className="lowercase"> {l.doors}-door {l.type} {l.color}</span>
                                            </h2>
                                            <div className="border border-gray-500 w-full my-4" />
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4 text-sm text-gray-300 mt-2">
                                                    <span className="py-1 px-3 bg-red-500 text-white text-md rounded-md">{l.year}</span>
                                                    <span className="">{l.mileage.toLocaleString()} kms</span>
                                                    <span className="capitalize">{l.transmission}</span>
                                                    <span className="capitalize">{l.fueltype}</span>
                                                </div>
                                                <p className="text-xl font-bold text-slate-100">
                                                    Ksh.{l.price.toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}

                            <div className="grid grid-cols-2 gap-6">
                                {listings.slice(1, 5).map((l, i) => {
                                    const isFavorite = localFavorites.includes(l.listingId);

                                    return (
                                        <div key={i} onClick={() => handleCardClick(l.slug)} className="relative bg-gray-900 text-white rounded-lg overflow-hidden shadow-lg group hover:cursor-pointer">
                                            <div className="relative overflow-hidden">
                                                <div className="absolute top-2 left-2 bg-gradient-to-r from-green-500 via-green-700 to-lime-700 text-white text-md sm:text-sm font-bold px-2 py-1 rounded shadow-lg z-10 animate-pulse">
                                                    Premium Pick
                                                </div>
                                                <img src={l.images[0]} alt={l.title} className="w-full h-[150px] object-cover opacity-55 transition-transform duration-[1200ms] ease-in-out group-hover:scale-110" />
                                                <div className="absolute bottom-2 left-0 w-full flex items-center justify-between px-6 text-slate-50">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); toggleFavorite(l); }}
                                                        className={`w-10 h-10 flex items-center justify-center z-[899] text-2xl ${isFavorite ? "text-red-500" : "text-gray-500"}`}
                                                    >
                                                        {isFavorite ? <FaStar /> : <FaRegStar />}
                                                    </button>
                                                    <button onClick={(e) => e.stopPropagation()} className="flex flex-row items-center gap-2 text-gray-300 z-[999] text-2xl">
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
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-[90%] px-6 flex flex-col justify-center items-center mb-8 mx-auto">
                <div className="md:hidden flex flex-col items-center text-center">
                    <p className="text-gray-600 text-md">Top Rated Vehicles</p>
                    <h1 className="text-2xl font-bold text-gray-900">Premium Selections</h1>
                    <div className="flex flex-row items-center gap-4 p-3">
                        <span className="font-semibold text-lg text-gray-800">Follow Us: </span>
                        <div className="flex flex-row items-center gap-3">
                            {[
                                { icon: <FaFacebook size={26} />, color: "hover:text-[#1877F2] hover:cursor-pointer hover:bg-[#E7F3FF]" },
                                { icon: <FaInstagram size={26} />, color: "hover:text-[#E4405F] hover:cursor-pointer hover:bg-[#FDE2E4]" },
                                { icon: <FaXTwitter size={26} />, color: "hover:text-black hover:cursor-pointer hover:bg-gray-200" }
                            ].map((social, index) => (
                                <span key={index} className={`rounded-full shadow-lg p-2 transition-all duration-300 ${social.color} bg-gray-100`}>
                                    {social.icon}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="hidden lg:hidden md:grid grid-cols-2 gap-6 mt-6 items-center justify-center mx-auto">
                    {listings.slice(0, 4).map((l, i) => {
                        const isFavorite = localFavorites.includes(l.listingId);

                        return (
                            <div key={i} onClick={() => handleCardClick(l.slug)} className="relative bg-gray-900 text-white rounded-lg overflow-hidden shadow-lg group hover:cursor-pointer">
                                <div className="relative overflow-hidden">
                                    <div className="absolute top-2 left-2 bg-gradient-to-r from-green-500 via-green-700 to-lime-700 text-white text-md sm:text-sm font-bold px-2 py-1 rounded shadow-lg z-10 animate-pulse">
                                        Premium Pick
                                    </div>
                                    <img src={l.images[0]} alt={l.title} className="w-full h-[250px] object-cover opacity-55 transition-transform duration-[1200ms] ease-in-out group-hover:scale-110" />
                                    <div className="absolute bottom-2 left-0 w-full flex items-center justify-between px-6 text-slate-50">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); toggleFavorite(l); }}
                                            className={`w-10 h-10 flex items-center justify-center z-[899] text-2xl ${isFavorite ? "text-red-500" : "text-gray-500"}`}
                                        >
                                            {isFavorite ? <FaStar /> : <FaRegStar />}
                                        </button>
                                        <button onClick={(e) => e.stopPropagation()} className="flex flex-row items-center gap-2 text-gray-300 z-[999] text-2xl">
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
                            </div>
                        )
                    })}
                </div>
                <div className="md:hidden grid grid-cols-1 gap-6 mt-6 items-center justify-center mx-auto">
                    {listings.slice(0, 4).map((l, i) => {
                        const isFavorite = localFavorites.includes(l.listingId);

                        return (
                            <div key={i} onClick={() => handleCardClick(l.slug)} className="relative bg-gray-900 text-white rounded-lg overflow-hidden shadow-lg group hover:cursor-pointer">
                                <div className="relative overflow-hidden">
                                    <div className="absolute top-2 left-2 bg-gradient-to-r from-green-500 via-green-700 to-lime-700 text-white text-md sm:text-sm font-bold px-2 py-1 rounded shadow-lg z-10 animate-pulse">
                                        Premium Pick
                                    </div>
                                    <img src={l.images[0]} alt={l.title} className="w-full h-[250px] object-cover opacity-55 transition-transform duration-[1200ms] ease-in-out group-hover:scale-110" />
                                    <div className="absolute bottom-2 left-0 w-full flex items-center justify-between px-6 text-slate-50">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); toggleFavorite(l); }}
                                            className={`w-10 h-10 flex items-center justify-center z-[899] text-2xl ${isFavorite ? "text-red-500" : "text-gray-500"}`}
                                        >
                                            {isFavorite ? <FaStar /> : <FaRegStar />}
                                        </button>
                                        <button onClick={(e) => e.stopPropagation()} className="flex flex-row items-center gap-2 text-gray-300 z-[999] text-2xl">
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
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    );
};

export default FeaturedListings;

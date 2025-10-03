import React, { useEffect, useState } from 'react'
import { FaImages, FaRegStar, FaStar } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toggleCompare } from '../../store/reducers/compare.reducer'
import { motion } from 'framer-motion'
import { add_to_favorite } from '../../store/reducers/listing.reducer'

const ListingCards = ({ listings, showCompareCheckboxes }) => {

    const navigate = useNavigate()
    // const [compareList, setCompareList] = useState([])
    const dispatch = useDispatch();
    const { selectedListings } = useSelector(state => state.compare);
    const { userInfo } = useSelector(state => state.auth)
    const { favorite } = useSelector(state => state.listing)
    const [localFavorites, setLocalFavorites] = useState([]);

    const handleCardClick = (slug) => {
        navigate(`/listing/details/${slug}`);
    }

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
        <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 my-6'>
            {
                listings.map((l, i) => {
                    const isFavorite = localFavorites.includes(l.listingId);

                    return (
                        <div key={i} onClick={() => handleCardClick(l.slug)} className='relative bg-gray-900 text-white rounded-lg overflow-hidden shadow-lg group hover:cursor-pointer'>
                            <div className="relative overflow-hidden">
                                <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                                    {l.isRecommended && (
                                        <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-md shadow-md animate-pulse">
                                            Recommended
                                        </span>
                                    )}
                                    {/* {l.isFeatured && (
                                        <span className="bg-purple-600 text-white text-xs font-semibold px-2 py-1 rounded-md shadow-md animate-bounce">
                                            Featured
                                        </span>
                                    )} */}
                                    {l.isPopular && (
                                        <span className="bg-yellow-500 text-black text-xs font-semibold px-2 py-1 rounded-md shadow-md">
                                            Popular
                                        </span>
                                    )}
                                </div>
                                <img src={l.images[0]} alt={l.slug} className="w-full h-[250px] object-cover opacity-55 transition-transform duration-[1200ms] ease-in-out group-hover:scale-110" />
                                <motion.div
                                    initial={{ x: "100%", opacity: 0 }}
                                    animate={{ x: showCompareCheckboxes ? 0 : "100%", opacity: showCompareCheckboxes ? 1 : 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="absolute top-2 right-0 w-full flex items-center justify-end px-6 text-slate-50"
                                >
                                    <label className="flex items-center space-x-2 bg-gray-800 p-2 rounded-lg shadow-md cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={selectedListings.includes(l.listingId)}
                                            onChange={(e) => {
                                                e.stopPropagation();
                                                dispatch(toggleCompare({ listingId: l.listingId, images: l.images }));
                                            }}
                                            className="w-5 h-5 text-red-400 accent-red-500"
                                        />
                                        <span className="text-sm font-medium">Compare</span>
                                    </label>
                                </motion.div>

                                <div className="absolute bottom-2 left-0 w-full flex items-center justify-between px-6 text-slate-50">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); toggleFavorite(l); }}
                                        className={`w-10 h-10 flex items-center justify-center z-[899] text-2xl ${isFavorite ? "text-red-500" : "text-slate-50"}`}
                                    >
                                        {isFavorite ? <FaStar /> : <FaRegStar />}
                                    </button>
                                    <button onClick={(e) => e.stopPropagation()} className="flex flex-row items-center gap-2 text-gray-300 z-[899] text-2xl"><FaImages /> <span className="text-xl font-bold">{l.images.length}</span> </button>
                                </div>
                            </div>
                            <div className="py-4 px-6">
                                <h2 className="text-lg font-semibold text-gray-100 truncate w-full capitalize">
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
                }
                )}
        </div>
    )
}

export default ListingCards
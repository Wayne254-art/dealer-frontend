import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { useNavigate } from 'react-router-dom';
import { FaImages, FaRegStar } from 'react-icons/fa';

const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 6 },
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 4 },
    tablet: { breakpoint: { max: 1024, min: 640 }, items: 2 },
    mobile: { breakpoint: { max: 640, min: 0 }, items: 1 },
};

const RecommendedListings = ({ listings }) => {
    const navigate = useNavigate();

    const handleCardClick = (slug) => {
        navigate(`/listing/details/${slug}`);
    };

    return (
        <div className="bg-slate-100 w-full flex justify-center py-4">
            <div className="w-[90%] mx-auto px-4 sm:px-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Recommended Listings</h2>
                {listings.length === 0 ? (
                    <p className="text-center text-gray-500">No listings available.</p>
                ) : (
                    <Carousel
                        autoPlay
                        autoPlaySpeed={6000}
                        infinite
                        arrows
                        responsive={responsive}
                        transitionDuration={500}
                        containerClass="gap-x-4"
                        itemClass="px-3 py-4"
                    >
                        {listings.map((l, i) => (
                            <div
                                key={i}
                                className="max-w-md border group transition-all duration-500 hover:shadow-md hover:-mt-3 rounded-md bg-gray-900 text-white cursor-pointer"
                                onClick={() => handleCardClick(l.slug)}
                            >
                                <div className="relative overflow-hidden rounded-md">
                                    <div className="absolute top-2 left-2 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 text-white text-md sm:text-sm font-bold px-2 py-1 rounded shadow-lg z-10 animate-pulse">
                                        Exclusive Hot Deal
                                    </div>
                                    <img
                                        src={l.images?.[0] || 'fallback-image.jpg'}
                                        alt={l.slug || 'No Image'}
                                        className="w-full h-[220px] object-cover opacity-55 transition-transform duration-[1200ms] ease-in-out group-hover:scale-110"
                                    />
                                    <div className="absolute bottom-2 left-0 w-full flex items-center justify-between px-4 sm:px-6 text-slate-50">
                                        <button
                                            onClick={(e) => e.stopPropagation()}
                                            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-slate-100 hover:text-gray-900 z-[999] text-xl sm:text-2xl"
                                        >
                                            <FaRegStar />
                                        </button>
                                        <button
                                            onClick={(e) => e.stopPropagation()}
                                            className="flex flex-row items-center gap-2 text-gray-300 z-[999] text-lg sm:text-2xl"
                                        >
                                            <FaImages />
                                            <span className="font-bold">{l.images?.length || 0}</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="py-3 px-4 sm:px-6">
                                    <h2 className="text-md sm:text-lg font-semibold text-gray-100 truncate">
                                        {l.make} {l.model}{' '}
                                        <span className="lowercase">
                                            {l.doors}-door {l.type} {l.color}
                                        </span>
                                    </h2>
                                    <p className="text-md sm:text-lg font-bold text-slate-100">
                                        Ksh.{l.price ? l.price.toLocaleString() : 'N/A'}
                                    </p>
                                    <div className="border border-gray-500 w-full my-2" />
                                    <div className="flex items-center gap-4 text-sm text-gray-300 mt-1">
                                        <span className="py-1 px-2 bg-red-500 text-white rounded-md">{l.year}</span>
                                        <span>{l.mileage ? `${l.mileage.toLocaleString()} kms` : 'N/A'}</span>
                                        <span className="capitalize">{l.transmission}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Carousel>
                )}
            </div>
        </div>
    );
};

export default RecommendedListings
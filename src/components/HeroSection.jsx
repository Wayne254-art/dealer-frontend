import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hero_listing_images, query_listings, setSelectedFilters } from '../store/reducers/home.reducers';
import { useNavigate } from 'react-router-dom';

import sedanIcon from '../assets/listings/Sedan.svg';
import coupeIcon from '../assets/listings/Coupe.svg';
import suvIcon from '../assets/listings/SUV.svg';
import convertibleIcon from '../assets/listings/Convertible.svg';
import wagonIcon from '../assets/listings/wagon.svg';
import hatchbackIcon from '../assets/listings/Hatchback.svg';

const HeroSection = () => {
    const dispatch = useDispatch();
    const { hero_images } = useSelector((state) => state.home);

    const [selectedType, setSelectedType] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(hero_listing_images());
    }, [dispatch]);

    const listingTypes = [
        { type: 'sedan', icon: sedanIcon },
        { type: 'coupe', icon: coupeIcon },
        { type: 'suv', icon: suvIcon },
        { type: 'hatchback', icon: hatchbackIcon },
        { type: 'convertible', icon: convertibleIcon },
        { type: 'wagon', icon: wagonIcon },
    ];

    const handleFilterClick = (type) => {
        // update Redux
        dispatch(setSelectedFilters({ type }));

        // query listings immediately
        dispatch(query_listings({ type }));

        // navigate
        navigate("/listing");
    };

    console.log('Hero_Images', hero_images)

    return (
        <section className="relative w-full h-[80vh] overflow-hidden">
            {/* Background Grid */}
            <div className="grid grid-cols-4 grid-rows-2 p-4">
                {hero_images.slice(0, 20).map((img, i) => (
                    <div
                        key={i}
                        className={`relative overflow-hidden ${i % 5 === 0 ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
                            }`}
                    >
                        <img
                            src={img.first_image}
                            alt="hero-images"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                    </div>
                ))}
            </div>

            {/* Overlay Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-80 text-[#d0d2d6] text-center">
                <h1 className="text-5xl font-bold mb-4">
                    Browse Your <span className="text-red-500">Dream Car</span>
                </h1>

                <div className="flex justify-center gap-6 mt-4">
                    {listingTypes.map((type, index) => (
                        <div key={index} className="text-center">
                            <div
                                className={`w-16 h-16 flex items-center justify-center border-2 rounded-full bg-transparent transition-all duration-300 cursor-pointer
                                    ${selectedType === type.type
                                        ? "border-red-500 bg-white"
                                        : "border-[#d0d2d6] hover:border-red-500"
                                    }`}
                                onClick={() => handleFilterClick(type.type)}
                            >
                                <img src={type.icon} alt={type.type} className="w-10 h-10" />
                            </div>
                            <p
                                className={`text-md mt-2 cursor-pointer ${selectedType === type.type ? "text-red-500 font-bold" : ""
                                    }`}
                            >
                                {type.type}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;

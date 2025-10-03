import React, { useState, useEffect } from "react";
import { FaCar, FaCogs, FaExternalLinkAlt, FaMapMarkerAlt, FaSearch } from "react-icons/fa";
import { LiaPhoneAltSolid } from "react-icons/lia";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { all_dealers } from "../store/reducers/home.reducers";

const Dealers = () => {
    const [sortBy, setSortBy] = useState("views");
    const [search, setSearch] = useState("");
    const [showNumber, setShowNumber] = useState(false);

    const dispatch = useDispatch();
    const { dealers, loading } = useSelector((state) => state.home);

    useEffect(() => {
        dispatch(all_dealers());
    }, [dispatch]);

    if (loading) return <p>Loading sellers...</p>;

    const formatNumber = (number) => {
        if (!number) return "";

        let formatted = number;

        // Normalize if starts with 07 or 01
        if (number.startsWith("07") || number.startsWith("01")) {
            formatted = "+254" + number.slice(1);
        }

        // Mask middle digits if hidden
        if (!showNumber) {
            return (
                formatted.slice(0, 4) + "*******" + formatted.slice(-3)
            );
        }

        return formatted;
    };

    // Filtering by search

    const filteredDealers = dealers.filter((dealer) =>
        dealer.shopInfo?.[0]?.yardTitle.toLowerCase().includes(search.toLowerCase())
    );

    // Sorting logic
    const sortedDealers = [...filteredDealers].sort((a, b) => {
        if (sortBy === "views") return b.views - a.views;
        if (sortBy === "cars") return b.cars - a.cars;
        if (sortBy === "title") return a.title.localeCompare(b.title);
        return 0;
    });

    return (
        <div className="w-[95%] md:w-[85%]  xl:w-[70%] mx-auto py-10">
            {/* Header with Search + Sort */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                    Displaying Local Car Dealerships
                </h2>

                <div className="flex flex-col sm:flex-row gap-4 items-center">
                    {/* Search bar */}
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search dealers..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border border-gray-300 rounded-md text-sm px-3 py-1 pl-8 w-48 sm:w-64"
                        />
                        <FaSearch className="absolute left-2 top-2 text-gray-400" />
                    </div>

                    {/* Sort dropdown */}
                    <div className="flex items-center gap-2">
                        <label htmlFor="sort" className="text-sm text-gray-600">
                            SORT BY:
                        </label>
                        <select
                            id="sort"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="border border-gray-300 rounded-md text-sm px-3 py-1"
                        >
                            <option value="reviews">Reviews</option>
                            <option value="cars">Cars in Stock</option>
                            <option value="title">Title</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Dealers List */}
            <div className="border-t border-gray-300">
                {sortedDealers.length > 0 ? (
                    sortedDealers.map((dealer) => (
                        <div
                            key={dealer.id}
                            className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 border-b border-gray-200"
                        >
                            {/* Logo + Name */}
                            <div className="flex items-center gap-4 w-full md:w-3/12">
                                <img
                                    src={dealer.logo}
                                    alt={dealer.shopInfo?.[0]?.yardTitle}
                                    className="w-24 h-12 object-contain"
                                />
                                <div>
                                    <h3 className="font-semibold text-gray-700">{dealer.shopInfo?.[0]?.yardTitle}</h3>
                                    <p className="text-sm text-gray-500">
                                        ({dealer.views} Views)
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col items-center gap-1 text-green-600 w-full md:w-2/12">
                                {(dealer.seltype === "dealer" || dealer.seltype === "both") && (
                                    <div className="flex flex-row items-center gap-2">
                                        <FaCar className="text-xl" />
                                        <span className="font-medium">{dealer.cars} Listings</span>
                                    </div>
                                )}

                                {(dealer.seltype === "garage" || dealer.seltype === "both") && (
                                    <div className="flex flex-row items-center gap-2">
                                        <FaCogs className="text-2xl" />
                                        <span className="font-medium">{dealer.products} Products</span>
                                    </div>
                                )}
                            </div>


                            <div className="flex flex-col items-center w-full md:w-3/12">
                                <div className="flex flex-row gap-2">
                                    <LiaPhoneAltSolid className="text-green-600 text-2xl" />
                                    <span className="font-medium">{formatNumber(dealer.shopInfo?.[0]?.officeNumber)}</span>
                                </div>
                                {!showNumber && (
                                    <button
                                        className="text-gray-500 text-sm underline"
                                        onClick={() => setShowNumber(true)}
                                    >
                                        Show number
                                    </button>
                                )}
                            </div>

                            <div className="flex items-center gap-2 w-full md:w-2/12">
                                <FaMapMarkerAlt className="text-green-600" />
                                <span className="text-gray-600">{dealer.shopInfo?.[0]?.yardLocation}, {dealer.shopInfo?.[0]?.county}</span>
                            </div>

                            <Link
                                to={
                                    dealer.seltype === "garage"
                                        ? `/seller/${dealer.slug}/product-ads`
                                        : `/seller/${dealer.slug}/listing-ads`
                                }
                                className="inline-flex gap-2 items-center justify-center px-4 py-2 rounded-md bg-green-400 text-white text-sm font-medium hover:bg-green-500 hover:scale-105 transition-all duration-300 ease-in-out shadow-sm hover:shadow-md"
                            >
                                View Seller
                                <FaExternalLinkAlt className="text-xs" />
                            </Link>

                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-center py-6">
                        No dealers found matching your search.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Dealers;


import React, { useEffect, useState } from "react";
import { FaExchangeAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { filter_listings, get_filters, query_listings } from "../store/reducers/home.reducers";
import { fetchCompareListings, toggleCompare } from "../store/reducers/compare.reducer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

const SearchListing = ({ setShowCompareCheckboxes }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { totalListings, totalNewListings, totalForeignUsedListings, totalLocalUsedListings, filters } = useSelector((state) => state.home);
    const selectedListings = useSelector((state) => state.compare.selectedListings);
    const selectedListingsImages = useSelector((state) => state.compare.selectedListingsImages);

    const [activeFilter, setActiveFilter] = useState("all");
    const [searchValue, setSearchValue] = useState("");
    const [showComparePanel, setShowComparePanel] = useState(false);

    const [selected, setSelected] = useState({});

    const handleSearchButton = () => {
        dispatch(query_listings(selected)); // send all selected filters to backend
    };

    useEffect(() => {
        dispatch(get_filters());
        dispatch(filter_listings({}));
    }, [dispatch]);

    useEffect(() => {
        if (selectedListings.length > 0) {
            setShowComparePanel(true);
        }
    }, [selectedListings]);

    const handleFilter = (condition) => {
        setActiveFilter(condition);
        dispatch(filter_listings({ condition }));
    };

    const handleSearch = (e) => {
        setSearchValue(e.target.value);
        dispatch(filter_listings({ condition: activeFilter, searchValue: e.target.value }));
    };

    const handleCompare = () => {
        if (selectedListings.length > 0) {
            dispatch(fetchCompareListings(selectedListings));
            navigate("/compare"); // Redirect to Compare Page
        }
    };

    const handleCompareLayoutsClick = () => {
        setShowComparePanel(!showComparePanel);
        setShowCompareCheckboxes(prev => !prev); // Toggle compare checkboxes globally
    };

    const handleCloseLayoutsClick = () => {
        setShowComparePanel(false);
        setShowCompareCheckboxes(false); // Toggle compare checkboxes globally
    };

    return (
        <div className="my-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Find Your Dream Car</h2>
            <div className="bg-[#123b47] p-4 rounded-md my-4">
                <div className="flex flex-col gap-4">
                    {/* Row 1 */}
                    <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Condition */}
                        <select
                            value={selected.condition || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, condition: e.target.value });
                                dispatch(query_listings({ condition: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Condition</option>
                            {filters.conditions.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>

                        {/* Make */}
                        <select
                            value={selected.make || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, make: e.target.value });
                                dispatch(query_listings({ make: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Make</option>
                            {filters.makes.map((m) => (
                                <option key={m} value={m}>{m}</option>
                            ))}
                        </select>

                        {/* Model */}
                        <select
                            value={selected.model || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, model: e.target.value });
                                dispatch(query_listings({ model: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Model</option>
                            {filters.models.map((m) => (
                                <option key={m} value={m}>{m}</option>
                            ))}
                        </select>

                        {/* Type */}
                        <select
                            value={selected.type || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, type: e.target.value });
                                dispatch(query_listings({ type: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Type</option>
                            {filters.types.map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>

                    {/* Row 2 */}
                    <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Price Range */}
                        <select
                            value={selected.priceRange || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, priceRange: e.target.value });
                                dispatch(query_listings({ priceRange: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Price-Range</option>
                            {[0, 1000000, 3000000, 5000000, 10000000, 13000000, 15000000, 20000000, 25000000, 30000000, 50000000, 70000000].map((p, i, arr) => {
                                if (i < arr.length - 1) {
                                    return (
                                        <option key={p} value={`${p}-${arr[i + 1]}`}>
                                            {p / 1000000}m - {arr[i + 1] / 1000000}m
                                        </option>
                                    );
                                } else {
                                    // Last option: 70m+
                                    return (
                                        <option key={p} value={`${p}+`}>
                                            {p / 1000000}m+
                                        </option>
                                    );
                                }
                            })}
                        </select>

                        {/* Year */}
                        <select
                            value={selected.year || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, year: e.target.value });
                                dispatch(query_listings({ year: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Year</option>
                            {filters.years.map((y) => (
                                <option key={y} value={y}>{y}</option>
                            ))}
                        </select>

                        {/* Transmission */}
                        <select
                            value={selected.transmission || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, transmission: e.target.value });
                                dispatch(query_listings({ transmission: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Transmission</option>
                            {filters.transmissions.map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>

                        {/* Fuel */}
                        <select
                            value={selected.fuelType || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, fuelType: e.target.value });
                                dispatch(query_listings({ fuelType: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Fuel</option>
                            {filters.fuels.map((f) => (
                                <option key={f} value={f}>{f}</option>
                            ))}
                        </select>
                    </div>

                    {/* Row 3 */}
                    <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Mileage */}
                        <select
                            value={selected.mileageRange || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, mileageRange: e.target.value });
                                dispatch(query_listings({ mileageRange: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Mileage</option>
                            {[0, 20000, 50000, 100000, 200000, 300000, 400000, 500000].map((m, i, arr) => {
                                if (i < arr.length - 1) {
                                    return (
                                        <option key={m} value={`${m}-${arr[i + 1]}`}>
                                            {m.toLocaleString()} - {arr[i + 1].toLocaleString()} km
                                        </option>
                                    );
                                } else {
                                    // Last option: 500,000+
                                    return (
                                        <option key={m} value={`${m}+`}>
                                            {m.toLocaleString()}+ km
                                        </option>
                                    );
                                }
                            })}
                        </select>

                        {/* Engine */}
                        <select
                            value={selected.engineSize || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, engineSize: e.target.value });
                                dispatch(query_listings({ engineSize: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Engine Size</option>
                            {filters.engines.map((e) => (
                                <option key={e} value={e}>{e}</option>
                            ))}
                        </select>

                        {/* Cylinders */}
                        <select
                            value={selected.cylinders || ""}
                            onChange={(e) => {
                                setSelected({ ...selected, cylinders: e.target.value });
                                dispatch(query_listings({ cylinders: e.target.value }));
                            }}
                            className="w-full px-3 py-2 rounded bg-gray-100 text-gray-700 focus:outline-none"
                        >
                            <option value="">Choose Cylinders</option>
                            {filters.cylinders.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>

                        {/* Search Button */}
                        <button
                            onClick={handleSearchButton}
                            className="w-full inline-flex gap-2 items-center justify-center px-4 py-2 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors duration-200"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            FIND DEALER
                        </button>
                    </div>
                </div>
            </div>
            {/* <div className="border border-gray-400 w-full my-4" /> */}
            <div className="flex items-center justify-between">
                <div className="flex flex-row items-center gap-6">
                    <button onClick={() => handleFilter("all")} className={`text-lg font-bold cursor-pointer ${activeFilter === "all" ? "text-red-500" : ""}`}>
                        All <span className="text-gray-400">({totalListings})</span>
                    </button>
                    <button onClick={() => handleFilter("new")} className={`text-lg font-bold cursor-pointer ${activeFilter === "new" ? "text-red-500" : ""}`}>
                        New <span className="text-gray-400">({totalNewListings})</span>
                    </button>
                    <button onClick={() => handleFilter("foreignused")} className={`text-lg font-bold cursor-pointer ${activeFilter === "foreignused" ? "text-red-500" : ""}`}>
                        Foreign Used <span className="text-gray-400">({totalForeignUsedListings})</span>
                    </button>
                    <button onClick={() => handleFilter("localused")} className={`text-lg font-bold cursor-pointer ${activeFilter === "localused" ? "text-red-500" : ""}`}>
                        Local Used <span className="text-gray-400">({totalLocalUsedListings})</span>
                    </button>
                </div>
                <div className="hidden lg:flex flex-row items-center gap-6">
                    <div
                        onClick={handleCompareLayoutsClick}
                        className="flex flex-row gap-2 items-center font-semibold text-xl cursor-pointer"
                    >
                        <FaExchangeAlt size={28} />
                        Compare
                        {(showComparePanel || selectedListings.length > 0) && (
                            <motion.span
                                initial={{ x: 20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                exit={{ x: 20, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="text-red-500 ml-1"
                            >
                                ({selectedListings.length})
                            </motion.span>
                        )}
                    </div>
                    <div>
                        <input
                            className="py-2 px-6 bg-gray-900 rounded-md text-slate-50"
                            placeholder="Enter keyword"
                            value={searchValue}
                            onChange={handleSearch}
                        />
                    </div>
                </div>
            </div>

            {/* Compare Panel */}
            <div
                className={`fixed bottom-4 left-4 w-[43%] h-[33%] bg-white shadow-xl z-[999] transform ${showComparePanel ? "translate-x-0" : "-translate-x-full"
                    } transition-transform duration-300 ease-in-out p-4 rounded-lg`}
            >
                <h2 className="text-lg font-bold">Compare List</h2>

                {selectedListings.length > 0 ? (
                    <>
                        <div className="flex gap-2 overflow-x-auto">
                            {selectedListingsImages.map((image, index) => (
                                <div key={index} className="relative">
                                    <img
                                        src={image}
                                        alt="Selected Listing"
                                        className="h-44 w-64 mx-auto object-cover rounded-md my-2"
                                    />
                                    {/* Cancel Button */}
                                    <button
                                        onClick={() => dispatch(toggleCompare({ listingId: selectedListings[index] }))}
                                        className="absolute top-4 right-2 bg-red-600 text-white rounded-full p-1 shadow-md hover:bg-red-700 transition"
                                    >
                                        <FaTimes size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button className="mt-4 py-2 px-4 bg-red-500 text-white rounded-md w-full" onClick={handleCompare}>
                            Compare
                        </button>
                    </>
                ) : (
                    <p className="text-gray-500">Your selected listings will appear here.</p>
                )}

                {selectedListings.length === 0 && (
                    <button className="mt-4 py-2 px-4 bg-red-500 text-white rounded-md w-full" onClick={handleCloseLayoutsClick}>
                        Close
                    </button>
                )}
            </div>
        </div>
    );
};

export default SearchListing;

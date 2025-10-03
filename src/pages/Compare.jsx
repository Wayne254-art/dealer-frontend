import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCompare, fetchCompareListings, toggleCompare } from "../store/reducers/compare.reducer";
import { motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

const Compare = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { selectedListings, comparedListings, loading } = useSelector((state) => state.compare);

    useEffect(() => {
        if (selectedListings.length < 2) {
            navigate("/listing"); // Redirect if less than 2 cars are selected
        }
    }, [selectedListings, navigate])

    useEffect(() => {
        if (selectedListings.length > 0) {
            dispatch(fetchCompareListings(selectedListings));
        }
    }, [selectedListings, dispatch]);

    // Format numbers with commas
    const formatNumber = (num) => (num ? new Intl.NumberFormat().format(num) : "-");

    // Format price as "Ksh. 5,000,000"
    const formatPrice = (num) => (num ? `Ksh. ${formatNumber(num)}` : "-");

    // Format mileage as "7,000 Kms"
    const formatMileage = (num) => (num ? `${formatNumber(num)} Kms` : "-");

    const formatEngineSize = (num) => {
        return num ? `${parseFloat(num).toFixed(1)} cc` : "-";
    }

    // Attribute keys to map backend data
    const attributeKeys = {
        "Price": "price",
        "Condition": "condition",
        "Type": "type",
        "Make": "make",
        "Model": "model",
        "Year": "year",
        "Drive Type": "drivetype",
        "Transmission": "transmission",
        "Fuel Type": "fueltype",
        "Mileage": "mileage",
        "Engine Size": "enginesize",
        "VIN": "vin",
        "Horse Power": "horsepower",
    };

    // Get correct attribute value
    const getAttributeValue = (listing, attribute) => {
        const key = attributeKeys[attribute];
        return key && listing[key] ? listing[key] : "-";
    };

    return (
        <div className="bg-white w-full flex justify-center py-8">
            <div className="w-[85%] mx-auto px-6">
                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr>
                                {/* Header - Aligned with Images */}
                                <th className="p-4 text-center">
                                    <h2 className="text-2xl font-bold">
                                        Compare <span className="text-gray-900">({selectedListings.length})</span>
                                    </h2>
                                    {selectedListings.length > 0 && (
                                        <button
                                            onClick={() => {
                                                dispatch(clearCompare());
                                                navigate("/listing");
                                            }}
                                            className="text-red-500 font-semibold hover:underline ml-4 my-4"
                                        >
                                            Clear All
                                        </button>
                                    )}
                                </th>
                                {comparedListings.map((listing, index) => (
                                    <th key={index} className="p-4 text-center relative">
                                        {/* Listing Image */}
                                        <motion.img
                                            src={listing.images[0]}
                                            alt={listing.title}
                                            className="h-48 w-80 mx-auto object-cover rounded-md"
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.4 }}
                                        />
                                        {/* Remove Button */}
                                        <button
                                            onClick={() => dispatch(toggleCompare({ listingId: listing.listingId }))}
                                            className="absolute top-4 right-2 bg-red-600 text-white rounded-full p-1 shadow-md hover:bg-red-700 transition"
                                        >
                                            <FaTimes size={18} />
                                        </button>
                                        <p className="font-bold mt-2 capitalize truncate">{listing.title}</p>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={comparedListings.length + 1} className="text-center p-4">
                                        Loading...
                                    </td>
                                </tr>
                            ) : (
                                [
                                    "Price",
                                    "Condition",
                                    "Type",
                                    "Make",
                                    "Model",
                                    "Year",
                                    "Drive Type",
                                    "Transmission",
                                    "Fuel Type",
                                    "Mileage",
                                    "Engine Size",
                                    "Horse Power",
                                    "VIN",
                                ].map((attribute, index) => (
                                    <tr key={index}>
                                        <td className="p-4 border font-semibold">{attribute}</td>
                                        {comparedListings.map((listing, idx) => (
                                            <td key={idx} className="p-4 border text-center">
                                                {attribute === "Price"
                                                    ? formatPrice(getAttributeValue(listing, attribute))
                                                    : attribute === "Mileage"
                                                        ? formatMileage(getAttributeValue(listing, attribute))
                                                        : attribute === "Engine Size"
                                                            ? formatEngineSize(getAttributeValue(listing, attribute))
                                                            : getAttributeValue(listing, attribute)}
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Compare;

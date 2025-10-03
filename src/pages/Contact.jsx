import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MdOutgoingMail } from "react-icons/md";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { messageClear, send_contact } from "../store/reducers/home.reducers";

const Contact = () => {
    const dispatch = useDispatch();
    const { loading, successMessage, errorMessage } = useSelector(
        (state) => state.home
    );

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        privacyPolicyAccepted: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(send_contact(form));
    };

    useEffect(() => {
        if (successMessage) {
            dispatch(messageClear());
            setForm({
                name: "",
                email: "",
                phone: "",
                message: "",
                privacyPolicyAccepted: false,
            });
        }
    }, [successMessage, dispatch]);

    return (
        <div className="px-2 py-6 w-full lg:w-[90%] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-2 py-6 items-center">
                {/* Contact Info Section */}
                <div className="flex flex-col">
                    <h1 className="text-3xl lg:text-5xl font-bold text-gray-900">Contact Us</h1>
                    <p className="my-6 text-gray-700">
                        A reputable, family-operated dealership offering a wide selection of
                        new, foreign-used and local-used vehicles at multiple locations
                        throughout the city. Committed to unbeatable prices and exceptional
                        customer service.
                    </p>
                    <div className="my-4">
                        <p>Biashara Street</p>
                        <p>Ruiru, Kiambu, Kenya</p>
                    </div>
                    <div className="my-6">
                        <Link
                            to="tel:254799703637"
                            className="flex items-center flex-row gap-2 text-xl lg:text-4xl font-bold"
                        >
                            <FaPhoneAlt size={24} className="text-red-500" />(+254) -
                            <span className="text-red-500">799-703-637</span>
                        </Link>
                        <Link
                            to="mailto:support@wayneautosales.com"
                            className="flex items-center gap-2 mt-3 text-gray-700"
                        >
                            <MdOutgoingMail size={24} className="text-red-500" />{" "}
                            support@wayneautosales.com
                        </Link>
                    </div>
                    <div className="flex items-center my-4">
                        <p className="mr-4">Follow Us</p>
                        <div className="flex gap-3">
                            <Link
                                to=""
                                className="p-3 shadow-md rounded-full bg-gray-100"
                            >
                                <FaFacebookF />
                            </Link>
                            <Link
                                to=""
                                className="p-3 shadow-md rounded-full bg-gray-100"
                            >
                                <FaInstagram />
                            </Link>
                            <Link
                                to=""
                                className="p-3 shadow-md rounded-full bg-gray-100"
                            >
                                <FaXTwitter />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Contact Form Section */}
                <div className="bg-gray-100 p-6 rounded-xl shadow-md">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                            <input
                                className="w-full p-3 rounded-md border border-gray-300 shadow-sm"
                                type="text"
                                name="name"
                                placeholder="Name *"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                            <input
                                className="w-full p-3 rounded-md border border-gray-300 shadow-sm"
                                type="email"
                                name="email"
                                placeholder="Email *"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                            <input
                                className="w-full p-3 rounded-md border border-gray-300 shadow-sm"
                                type="tel"
                                name="phone"
                                placeholder="Phone"
                                value={form.phone}
                                onChange={handleChange}
                            />
                        </div>
                        <textarea
                            className="w-full p-3 rounded-md border border-gray-300 shadow-sm"
                            name="message"
                            placeholder="Message *"
                            rows="5"
                            value={form.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                name="privacyPolicyAccepted"
                                checked={form.privacyPolicyAccepted}
                                onChange={handleChange}
                                required
                            />
                            <label className="text-gray-700">
                                I accept the{" "}
                                <Link to="#" className="text-red-500">
                                    privacy policy
                                </Link>
                            </label>
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-red-500 text-white font-bold py-3 rounded-md hover:bg-red-600 transition"
                        >
                            {loading ? "Sending..." : "Send"}
                        </button>

                        {errorMessage && (
                            <p className="text-red-500 mt-2">{errorMessage}</p>
                        )}
                    </form>
                </div>
            </div>

            {/* Map Section */}
            <div className="mt-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Find Us Here</h2>
                <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.939894585342!2d36.958503774964306!3d-1.1441984988590538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18255e17b86f98db%3A0x7f22f91553787c8b!2sZetech%20University%20-%20Ruiru%20Campus!5e0!3m2!1sen!2ske!4v1694000000000!5m2!1sen!2ske"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default Contact;

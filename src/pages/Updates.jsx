import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { get_all_blogs, get_listings } from '../store/reducers/home.reducers';
import { FaRegCalendarCheck } from "react-icons/fa";
import { MdOutlineCategory } from "react-icons/md";

const Updates = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch();
    const { blogs, latest_listing } = useSelector((state) => state.home);

    useEffect(() => {
        dispatch(get_all_blogs());
    }, [dispatch]);

    useEffect(() => {
        dispatch(get_listings())
    }, [dispatch])

    const handleButtonClick = (slug) => {
        navigate(`/update/details/${slug}`);
    }

    // Assuming blogs is already loaded from Redux
    const categoryMap = blogs.reduce((acc, blog) => {
        if (blog.category) {
            acc[blog.category] = (acc[blog.category] || 0) + 1;
        }
        return acc;
    }, {});

    const categories = Object.entries(categoryMap)
        .map(([title, count]) => ({ title, count }))
        .sort((a, b) => b.count - a.count);

    return (
        <div className="w-[95%] lg:w-[85%] mx-auto my-10 flex flex-col lg:flex-row gap-8 p-1">
            {/* Main Blog Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 w-full lg:w-8/12 gap-6">
                {blogs?.map((b) => (
                    <div key={b.blogId} className="rounded-xl overflow-hidden border shadow-md bg-white">
                        <img src={b.image} alt={b.title} className="w-full h-60 lg:h-[60%] object-cover" />
                        <div className="p-5">
                            <h2 onClick={() => handleButtonClick(b.slug)} className="text-xl font-semibold mb-1 capitalize hover:text-red-500 hover:cursor-pointer">{b.title}</h2>
                            <div className="flex flex-row items-center gap-3 text-gray-500 text-sm mb-2">
                                <span className='flex flex-row items-center gap-1'><MdOutlineCategory className='text-red-500' size={16} />{b.category}</span>
                                <span className='font-extrabold'> | </span>
                                <span className='flex flex-row items-center gap-1'> <FaRegCalendarCheck className='text-red-500' size={16} />{new Date(b.createdAt).toDateString()}</span>
                            </div>
                            <p className="text-sm text-gray-600 mb-3 line-clamp-3">{b.description1}</p>
                            <button onClick={() => handleButtonClick(b.slug)} className="bg-red-500 hover:text-red-600 hover:bg-white border-2 border-red-500 text-white font-bold px-4 py-2 rounded uppercase">
                                Read more
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6 w-full lg:w-4/12">
                {/* Search */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <input
                        type="text"
                        placeholder="Search ..."
                        className="w-full border p-2 rounded-md outline-none"
                    />
                </div>

                {/* Categories */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h3 className="font-bold text-lg mb-3">Categories</h3>
                    <ul className="space-y-2 text-sm">
                        {categories.map((cat, i) => (
                            <li key={i} className="flex justify-between">
                                <span>{cat.title}</span>
                                <span className="text-orange-500">({cat.count})</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Recent Posts */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h3 className="font-bold text-lg mb-3">Recent Posts</h3>
                    {latest_listing?.map((l) => (
                        <div key={l.listingId} className="flex items-center gap-3 mb-3">
                            <img src={l.images[0]} className="w-16 h-16 object-cover rounded" alt="recent" />
                            <div>
                                <Link
                                    to={`/blog/${l.id}`}
                                    className="text-sm font-medium hover:text-orange-500"
                                >
                                    {l.title}
                                </Link>
                                <p className="text-xs text-gray-900 line-clamp-2">
                                    {l.description}
                                </p>
                                <p className="text-xs text-gray-400">
                                    {new Date(l.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Updates;

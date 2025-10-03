import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { get_blog_details } from '../store/reducers/home.reducers'
import { MdOutlineCategory } from 'react-icons/md';
import { FaRegCalendarCheck, FaRegComment } from 'react-icons/fa';
import { FaFacebook, FaXTwitter } from 'react-icons/fa6';
import Comments from '../components/Comments';

const dummyBlogs = [
    {
        id: 1,
        title: 'How Close are we to Autonomous Cars?',
        image: 'https://cdn.motor1.com/images/mgl/0ANzB/s1/bentley-continental-gt-speed.webp',
        description:
            'How the adventure ended will be seen anon. Aouda was anxious, though she said nothing...',
        author: 'George Brown',
        authorImage: '/avatar.jpg',
        createdAt: '2020-03-25',
    },
    {
        id: 2,
        title: '10 Most Comfortable Luxury Cars in 2020',
        image: 'https://cdn.motor1.com/images/mgl/g6ZbZ/s1/most-comfortable-luxury-cars.jpg',
        description:
            'Mr. Fogg’s manoeuvre simply glorious. The captain had said “between eleven and twelve knots,” and the...',
        author: 'Isabella Evans',
        authorImage: '/avatar.jpg',
        createdAt: '2020-03-25',
    },
];

const categories = [
    { title: 'Auto Detailing', count: 6 },
    { title: 'Car News', count: 8 },
    { title: 'Car Reviews', count: 5 },
    { title: 'Classic Cars', count: 6 },
];

const UpdateDetails = () => {
    const { slug } = useParams()
    const dispatch = useDispatch()
    const { blog } = useSelector(state => state.home)

    useEffect(() => {
        dispatch(get_blog_details(slug))
    }, [slug, dispatch])

    const recentPosts = dummyBlogs.slice(0, 2);

    return (
        <div className="w-full xl:w-[75%] mx-auto my-10 flex flex-col lg:flex-row gap-8">
            {/* Main Blog Cards */}
            <article className="w-full xl:w-3/4 space-y-8">
                <div className='w-[80%] mx-auto'>
                    <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-60 lg:h-[400px] object-cover rounded-xl shadow-md"
                    />

                    {/* Title & Meta */}
                    <header className="space-y-4">
                        <h1 className="text-xl lg:text-4xl font-extrabold leading-tight">{blog.title}</h1>
                        <div className="flex flex-wrap items-center text-gray-500 gap-4 text-sm">
                            <span className="flex items-center gap-1">
                                <MdOutlineCategory className="text-red-500" /> {blog.category}
                            </span>
                            <span className="flex items-center gap-1">
                                <FaRegCalendarCheck className="text-red-500" />{' '}
                                {new Date(blog.createdAt).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                                <FaRegComment className="text-red-500" /> {blog.commentsCount} Comments
                            </span>
                            <span className="flex flex-wrap gap-2">
                                {blog.tags?.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs uppercase bg-gray-100 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </span>
                        </div>
                    </header>

                    {/* Body */}
                    <div className="prose prose-lg max-w-none">
                        <p className='p-2'>{blog.description1}</p>

                        <blockquote className="border-l-4 border-red-500 pl-4 text-gray-700 font-medium italic p-2">
                            "Our mission is to make automotive buying and selling more transparent, accessible, and efficient across Kenya."
                        </blockquote>

                        <p className='p-2'>{blog.description2}</p>
                    </div>

                    <div className='flex items-center justify-start my-4'>
                        <div className='flex flex-row gap-2'>
                            <Link to='' className='px-4 py-1 bg-blue-500 text-slate-50 rounded-md flex flex-row items-center gap-2 capitalize'><FaFacebook /> Share</Link>
                            <Link to='' className='px-4 py-1 bg-gray-900 text-slate-50 rounded-md flex flex-row items-center gap-2 capitalize'><FaXTwitter />Tweet</Link>
                        </div>
                    </div>

                    <Comments />
                </div>
            </article>

            {/* Sidebar */}
            <div className="space-y-6 w-[90%] xl:w-1/4 pl-4 lg:pl-0">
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
                    {recentPosts.map((post) => (
                        <div key={post.id} className="flex items-center gap-3 mb-3">
                            <img src={post.image} className="w-16 h-16 object-cover rounded" alt="recent" />
                            <div>
                                <Link
                                    to={`/blog/${post.id}`}
                                    className="text-sm font-medium hover:text-orange-500"
                                >
                                    {post.title}
                                </Link>
                                <p className="text-xs text-gray-400">
                                    {new Date(post.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default UpdateDetails
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { add_to_cart, add_to_wishlist, messageClear, remove_from_wishlist_local, setProductInCart } from '../store/reducers/cart.reducer';
import { get_product } from '../store/reducers/home.reducers';
import { MdBusiness, MdOutlineKeyboardArrowRight, MdShoppingCart, MdShoppingCartCheckout } from 'react-icons/md';
import Carousel from 'react-multi-carousel';
import Ratings from '../components/Ratings';
import { FaCopy, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { AiFillHeart } from 'react-icons/ai';
import toast from 'react-hot-toast';
import Reviews from '../components/Reviews';
import fallbackImage from '../assets/seller.png';
import { BsClockHistory } from 'react-icons/bs';
import { FcAdvertising, FcBusinessman } from "react-icons/fc";
import { LuMailCheck } from "react-icons/lu";

const adMessages = [
    "Drive Your Dream – Only at Wayne_Auto_Sales",
    "Trusted Car Importers Across East Africa",
    "Affordable Prices, Unmatched Quality",
    "Your Reliable Partner for Auto Imports",
    "Wide Selection from Japan, UK & Singapore"
];


const ProductDetails = () => {

    const navigate = useNavigate()
    const { slug } = useParams()
    const dispatch = useDispatch()
    const { product, relatedProducts } = useSelector(state => state.home)
    const { userInfo } = useSelector(state => state.auth)
    const { cartProductPresence, errorMessage, successMessage } = useSelector(state => state.cart)
    const [image, setImage] = useState('')
    const [state, setState] = useState('reviews')
    const shareUrl = encodeURIComponent(window.location.href)
    const productTitle = encodeURIComponent(product.name || "Product")
    const [quantity, setQuantity] = useState(1)
    const [index, setIndex] = useState(0);

    const handleFacebookShare = () => {
        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        window.open(facebookUrl, '_blank', 'noopener,noreferrer');
    }

    const handleTwitterShare = () => {
        const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(productTitle)}&hashtags=WayneAutoSales,CarDeals`;
        window.open(twitterUrl, '_blank', 'noopener,noreferrer');
    };

    const handleWhatsAppShare = () => {
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`Check out this product: ${productTitle} - ${shareUrl}`)}`;
        window.open(whatsappUrl, '_blank');
    };

    const handleCopyToClipboard = () => {
        navigator.clipboard.writeText(shareUrl)
            .then(() => {
                toast.success('copied to clipboard!');
            })
            .catch(() => {
                toast.error('Failed to copy link');
            });
    };

    const responsive = {
        superLargeDesktop: {
            breakpoint: { max: 4000, min: 3000 },
            items: 7
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 5
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 4
        },
        mdtablet: {
            breakpoint: { max: 991, min: 464 },
            items: 4
        },
        mobile: {
            breakpoint: { max: 768, min: 0 },
            items: 4
        },
        smmobile: {
            breakpoint: { max: 640, min: 0 },
            items: 3
        },
        xsmobile: {
            breakpoint: { max: 440, min: 0 },
            items: 3
        }
    }

    useEffect(() => {
        if (userInfo && product?.length) {
            product.forEach((p) => {
                dispatch(
                    get_cart_and_wishlist_counts({
                        userId: userInfo.id,
                        productId: p.productId,
                    })
                );
            });
        }
    }, [userInfo, product, dispatch]);

    const add_cart = () => {
        if (userInfo) {
            dispatch(
                add_to_cart({
                    userId: userInfo.id,
                    quantity,
                    productId: product.productId,
                })
            ).then((res) => {
                if (res.meta.requestStatus === 'fulfilled') {
                    dispatch(setProductInCart({ productId: product.productId }));
                    dispatch(remove_from_wishlist_local(product.productId));
                }
            });
        } else {
            navigate('/login');
        }
    }

    const add_wishlist = () => {
        if (userInfo) {
            dispatch(add_to_wishlist({
                userId: userInfo.id,
                productId: product.productId,
                title: product.title,
                price: product.price,
                image: product.images[0],
                discount: product.discount,
                rating: product.rating,
                slug: product.slug
            }))
        } else {
            navigate('/login')
        }

    }

    useEffect(() => {
        dispatch(get_product(slug))
    }, [slug, dispatch])

    useEffect(() => {
        if (errorMessage) {
            toast.error(errorMessage)
            dispatch(messageClear())
        }
        if (successMessage) {
            toast.success(successMessage)
            dispatch(messageClear())
        }
    }, [errorMessage, successMessage, dispatch])

    // const buy = () => {
    //     if (userInfo) {
    //         let price = 0;
    //         if (product.discount !== 0) {
    //             price = product.price - Math.floor((product.price * product.discount) / 100)
    //         } else {
    //             price = product.price
    //         }
    //         const obj = [
    //             {
    //                 sellerId: product.sellerId,
    //                 shopName: product.shopName,
    //                 price: quantity * (price - Math.floor((price * 3) / 100)),
    //                 products: [
    //                     {
    //                         quantity,
    //                         productInfo: product
    //                     }
    //                 ]
    //             }
    //         ]
    //         navigate('/shipping', {
    //             state: {
    //                 products: obj,
    //                 price: price * quantity,
    //                 shipping_fee: 125 + (85 * quantity),
    //                 items: quantity
    //             }
    //         })
    //     } else {
    //         navigate('/login')
    //     }
    // }

    const buy = () => {
        if (userInfo) {
            // Calculate base product price after discount
            const basePrice = product.discount
                ? product.price - Math.floor((product.price * product.discount) / 100)
                : product.price;

            const quantityTotal = basePrice * quantity;
            const shipping_fee = 125 + (85 * quantity);
            const subtotal = quantityTotal + shipping_fee;
            const vat = Math.round(subtotal * 0.16);
            const total = subtotal + vat;
            const sellerPrice = Math.round(total * 0.865); // 86.5% to seller

            const sellerOrder = [
                {
                    sellerId: product.sellerId,
                    shopName: product.shopName,
                    price: sellerPrice, // seller's portion
                    products: [
                        {
                            quantity,
                            productInfo: product,
                        },
                    ],
                },
            ];

            navigate('/shipping', {
                state: {
                    products: sellerOrder,
                    price: quantityTotal, // subtotal before shipping
                    shipping_fee,
                    subtotal,
                    vat,
                    total,
                    items: quantity,
                },
            });
        } else {
            navigate('/login');
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % adMessages.length);
        }, 3000); // switch every 3 seconds

        return () => clearInterval(interval);
    }, []);

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'long' });
        const year = date.getFullYear();

        const getSuffix = (d) => {
            if (d > 3 && d < 21) return 'th';
            switch (d % 10) {
                case 1: return 'st';
                case 2: return 'nd';
                case 3: return 'rd';
                default: return 'th';
            }
        };

        return `${day}${getSuffix(day)} ${month}, ${year}`;
    }

    return (
        <div className='bg-slate-50'>
            <div className='relative h-[220px] bg-[url("/banner/banner1.jpg")] bg-cover bg-no-repeat bg-left flex items-center justify-center'>
                <div className="absolute inset-0 bg-black/70 z-0" />
                <div className="relative z-10 text-white text-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -40, opacity: 0 }}
                            transition={{ duration: 0.7, ease: "easeInOut" }}
                            className="text-2xl font-bold"
                        >
                            {adMessages[index]}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
            <div className='bg-slate-100 py-5 mb-5'>
                <div className='w-[90%] h-full mx-auto'>
                    <div className='flex justify-start items-center text-md text-slate-600 w-full truncate'>
                        <Link to='/'>Home</Link>
                        <span className='pt-1'><MdOutlineKeyboardArrowRight /></span>
                        <Link to='/'>{product.category}</Link>
                        <span className='pt-1'><MdOutlineKeyboardArrowRight /></span>
                        <span>{product.title}</span>
                    </div>
                </div>
            </div>
            <section>
                <div className='w-[90%] xl:w-[80%] h-full mx-auto'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                        <div>
                            <div className='border relative'>
                                <img
                                    className="lg:h-[550px] h-[300px] w-full object-cover"
                                    src={image ? image : product.images?.[0]}
                                    alt={product.name}
                                />
                            </div>
                            <div className='py-3'>
                                {
                                    product.images &&
                                    <Carousel
                                        autoPlay={true}
                                        infinite={true}
                                        responsive={responsive}
                                        transitionDuration={500}
                                    >
                                        {
                                            product.images.map((img, i) => {
                                                return (
                                                    <div key={i} onClick={() => setImage(img)}>
                                                        <img className='h-[120px] cursor-pointer' src={img} alt="product-image" />
                                                    </div>
                                                )
                                            })
                                        }
                                    </Carousel>
                                }
                            </div>
                        </div>
                        <div className='flex flex-col gap-5'>
                            <div className='text-3xl text-slate-600 font-bold uppercase'>
                                <h2>{product.title}</h2>
                            </div>
                            <div className='flex justify-start items-center gap-4'>
                                <div className='flex text-xl'>
                                    <Ratings ratings={product.rating} />
                                </div>
                                <span className='text-green-500'>({product.rating ? product.rating : '0'})</span>
                                <span className='text-red-500'>({product.reviews ? product.reviews : '0'}) Reviews</span>
                            </div>
                            <div className='text-2xl text-red-500 font-bold flex flex-col md:flex-row gap-3'>
                                {
                                    product?.discount !== 0 ? (
                                        <>
                                            <h2 className='line-through'>
                                                Ksh. {(product?.price ?? 0).toLocaleString()}
                                            </h2>
                                            <h2>
                                                Ksh. {((product?.price ?? 0) - Math.floor(((product?.price ?? 0) * (product?.discount ?? 0)) / 100)).toLocaleString()}
                                                (-{product?.discount ?? 0}%)
                                            </h2>
                                        </>
                                    ) : (
                                        <h2>Price: Ksh.{(product?.price ?? 0).toLocaleString()}</h2>
                                    )
                                }
                            </div>
                            <p className='text-slate-600 text-md font-semibold break-words line-clamp-6 overflow-hidden'>{product.description}</p>
                            <div className="grid w-full grid-cols-1 gap-3 pb-10 border-b items-center">
                                {product.stock ? (
                                    <div className="flex flex-row gap-3 items-center w-full xl:w-1/2">
                                        {cartProductPresence?.[product.productId] ? (
                                            // Already in cart → show Checkout button
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate('/cart');
                                                }}
                                                className="mt-2 bg-green-400 hover:bg-green-600 text-white font-bold text-sm px-6 py-2 rounded-md flex items-center gap-2 justify-center transition-all w-full cursor-pointer"
                                            >
                                                <MdShoppingCartCheckout size={24} /> CHECKOUT
                                            </button>
                                        ) : (
                                            // Not in cart → show Add to Cart + quantity counter
                                            <>
                                                <button
                                                    onClick={add_cart}
                                                    className="flex items-center justify-center gap-2 px-6 py-2 h-12 hover:shadow-lg hover:shadow-green-500/40 bg-green-500 text-white rounded-md cursor-pointer w-full"
                                                >
                                                    <MdShoppingCart /> ADD TO CART
                                                </button>

                                                <div className="flex items-center justify-between border border-gray-300 rounded-md h-12 w-40 overflow-hidden">
                                                    <div
                                                        onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                                                        className={`px-3 py-3 select-none ${quantity <= 1
                                                            ? 'opacity-50 cursor-not-allowed'
                                                            : 'hover:bg-gray-200 cursor-pointer'
                                                            }`}
                                                    >
                                                        -
                                                    </div>
                                                    <div className="py-2 text-center w-6">{quantity}</div>
                                                    <div
                                                        onClick={() => quantity < product.stock && setQuantity(quantity + 1)}
                                                        className={`px-3 py-3 select-none ${quantity >= product.stock
                                                            ? 'opacity-50 cursor-not-allowed'
                                                            : 'hover:bg-gray-200 cursor-pointer'
                                                            }`}
                                                    >
                                                        +
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                ) : null}
                                <div className="w-full xl:w-1/2">
                                    <button
                                        onClick={add_wishlist}
                                        className="flex items-center justify-center gap-2 px-6 py-2 w-full h-12 cursor-pointer hover:shadow-lg hover:shadow-cyan-500/40 bg-cyan-500 text-white rounded-md"
                                    >
                                        <AiFillHeart />Add to wishlist
                                    </button>
                                </div>
                            </div>
                            <div className='flex py-5 gap-5'>
                                <div className='w-[150px] text-black font-bold text-xl flex flex-col gap-5'>
                                    <span>Availability</span>
                                    <span>SKU</span>
                                    <span>Share on</span>
                                </div>
                                <div className='flex flex-col gap-5'>
                                    <span className={`font-semibold ${product.stock ? 'text-green-600' : 'text-red-500'}`}>
                                        {product.stock ? `In Stock (${product.stock})` : 'Out of Stock'}
                                    </span>

                                    <span className='font-semibold w-[150px] truncate'>
                                        {product.sku}
                                    </span>

                                    <ul className='flex justify-start items-center gap-1 lg:gap-4'>
                                        <li>
                                            <button title="Share on Facebook" className='w-[40px] h-[40px] bg-indigo-600 text-white rounded-full flex justify-center items-center shadow-md hover:bg-[#4267B2] hover:scale-110 hover:rotate-6 transition-all duration-300 cursor-pointer' onClick={handleFacebookShare}>
                                                <FaFacebookF />
                                            </button>
                                        </li>
                                        <li>
                                            <button title="Share on X" className='w-[40px] h-[40px] bg-cyan-500 text-white rounded-full flex justify-center items-center shadow-md hover:bg-black hover:scale-110 hover:rotate-6 transition-all duration-300 cursor-pointer' onClick={handleTwitterShare}>
                                                <FaXTwitter />
                                            </button>
                                        </li>
                                        <li>
                                            <button onClick={handleWhatsAppShare} title="Share on whatsapp" className='w-[40px] h-[40px] bg-green-500 hover:bg-[#25D366] text-white rounded-full flex justify-center items-center shadow-md hover:scale-110 hover:rotate-6 transition-all duration-300 cursor-pointer'>
                                                <FaWhatsapp />
                                            </button>
                                        </li>
                                        <li>
                                            <button onClick={handleCopyToClipboard} title="copy link" className='w-[40px] h-[40px] hover:bg-gray-700 bg-gray-500 text-white rounded-full flex items-center justify-center shadow-md hover:scale-110 hover:rotate-6 transition-all duration-300 cursor-pointer'>
                                                <FaCopy />
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3 mt-4 w-full">
                                {product.stock && (
                                    <button onClick={buy} className="flex items-center justify-center gap-2 h-[50px] px-6 bg-emerald-500 text-white font-semibold rounded-md hover:shadow-lg hover:shadow-emerald-500/40 transition-all">
                                        Buy Now
                                    </button>
                                )}

                                <Link to={`/dashboard/chat/${product.sellerId}`} className="flex items-center justify-center gap-2 h-[50px] px-6 bg-lime-500 text-white font-semibold rounded-md hover:shadow-lg hover:shadow-lime-500/40 transition-all">
                                    Chat Seller
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className='w-full xl:w-[80%] h-full mx-auto p-2'>
                    <div className='flex flex-wrap'>
                        <div className='lg:w-8/12 w-full mx-auto'>
                            <div className='lg:pr-6'>
                                <div className='grid grid-cols-2'>
                                    <button onClick={() => setState('reviews')} className={`py-1 hover:text-white px-5 hover:bg-green-500 ${state === 'reviews' ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-700'} rounded-l-sm cursor-pointer`}>Reviews</button>
                                    <button onClick={() => setState('description')} className={`py-1 px-5 hover:text-white hover:bg-green-500 ${state === 'description' ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-700'} rounded-r-sm cursor-pointer`}>Description</button>
                                </div>
                                <div>
                                    {
                                        state === 'reviews' ? <Reviews product={product} /> : <div className="p-5 bg-white shadow-md rounded-md">
                                            <h2 className="text-xl font-semibold text-gray-700">Product Details</h2>
                                            <p className="py-3 text-slate-600 break-words line-clamp-15 overflow-hidden">{product.description}</p>

                                            <table className="w-full border border-gray-300">
                                                <tbody>
                                                    <tr>
                                                        <td className="p-3 font-semibold border">Category</td>
                                                        <td className="p-3 border">{product.category}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="p-3 font-semibold border">Brand</td>
                                                        <td className="p-3 border">{product.brand}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="p-3 font-semibold border">Title</td>
                                                        <td className="p-3 border">{product.title}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="p-3 font-semibold border">Condition</td>
                                                        <td className="p-3 border">{product.condition}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="p-3 font-semibold border">Discount</td>
                                                        <td className="p-3 border">- {product.discount} %</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="p-3 font-semibold border">Price</td>
                                                        <td className="p-3 border">Ksh. {(product.price - Math.floor((product.price * product.discount) / 100)).toLocaleString()}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="p-3 font-semibold border">Stock</td>
                                                        <td className="p-3 border">{product.stock}</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    }
                                </div>
                            </div>
                        </div>
                        <div className="flex w-full lg:w-4/12 items-center justify-center">
                            <div className="w-full overflow-hidden transition duration-300 mx-auto lg:pl-6">
                                {product?.Seller && (
                                    <div>
                                        <div className="p-2 flex w-full gap-4 items-center border-b">
                                            <img
                                                src={product.Seller.Image || fallbackImage}
                                                alt={product.Seller.name}
                                                className="w-24 h-24 object-cover rounded-full shadow-md"
                                            />

                                            <div className="flex flex-col justify-center space-y-1">
                                                <div className='flex xl:flex-row flex-col gap-4 xl:items-center items-start'>
                                                    <h2 className="text-lg font-bold text-gray-900 uppercase">
                                                        {product.Seller.name || "Unknown Seller"}
                                                    </h2>
                                                    <p className="flex flex-row items-center gap-1 text-sm text-gray-500">
                                                        <BsClockHistory /> Joined {formatDate(product.Seller.createdAt)}
                                                    </p>
                                                </div>
                                                <div className='flex xl:flex-row flex-col gap-4 xl:items-center items-start'>
                                                    <p className="flex flex-row items-center gap-1 text-sm text-gray-500">
                                                        <LuMailCheck />{product.Seller.email}
                                                    </p>
                                                    <p className="text-sm text-gray-500 flex items-center gap-1">
                                                        {product.Seller.accountType === 'business' ? (
                                                            <>
                                                                <MdBusiness className="text-base" />
                                                                Registered Business
                                                            </>
                                                        ) : (
                                                            <>
                                                                <FcBusinessman className="text-base" />
                                                                Private Seller
                                                            </>
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        {product.Seller?.shopInfo?.length > 0 && (
                                            <div className="flex flex-col justify-between">
                                                <div className="mt-2 bg-gray-100 p-4 rounded-lg shadow-sm">
                                                    <h3 className="text-lg font-semibold text-gray-800 mb-2">🏪 Business Info</h3>
                                                    <ul className="text-sm text-gray-700 space-y-1">
                                                        <li><strong>Title:</strong> {product.Seller.shopInfo[0].yardTitle}</li>
                                                        <li>
                                                            <strong>Location:</strong> {product.Seller.shopInfo[0].yardLocation}, {product.Seller.shopInfo[0].county}
                                                        </li>
                                                        <li><strong>Building:</strong> {product.Seller.shopInfo[0].building}</li>
                                                        <li><strong>Office Number:</strong> {product.Seller.shopInfo[0].officeNumber}</li>
                                                    </ul>
                                                </div>

                                                <NavLink
                                                    to={`/seller/${product.Seller.slug}/product-ads`}
                                                    className="flex flex-row items-center gap-1 text-red-500 text-sm font-semibold hover:underline mt-2"
                                                >
                                                    <FcAdvertising size={26} /> View all ads related to seller
                                                </NavLink>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ProductDetails
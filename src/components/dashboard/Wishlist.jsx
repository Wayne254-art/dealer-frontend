import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import toast from 'react-hot-toast'
import { FaRegTrashCan } from 'react-icons/fa6'
import { MdFavoriteBorder, MdShoppingCart, MdShoppingCartCheckout } from 'react-icons/md';
import Ratings from '../Ratings'
import {
    get_wishlist_products,
    remove_wishlist,
    messageClear,
    add_to_cart,
    setProductInCart,
    get_cart_and_wishlist_counts,
    remove_from_wishlist_local
} from '../../store/reducers/cart.reducer'

const Wishlist = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { userInfo } = useSelector(state => state.auth);
    const { cartProductPresence, wishlist, successMessage } = useSelector(state => state.cart);

    useEffect(() => {
        if (userInfo?.id) {
            dispatch(get_wishlist_products(userInfo.id));
        }
    }, [dispatch, userInfo]);
    useEffect(() => {
        if (userInfo && wishlist?.length) {
            wishlist.forEach((w) => {
                dispatch(
                    get_cart_and_wishlist_counts({
                        userId: userInfo.id,
                        productId: w.productId,
                    })
                );
            });
        }
    }, [userInfo, wishlist, dispatch]);

    const add_cart = (e, productId) => {
        e.stopPropagation();
        if (userInfo) {
            dispatch(
                add_to_cart({
                    userId: userInfo.id,
                    quantity: 1,
                    productId,
                })
            ).then((res) => {
                if (res.meta.requestStatus === 'fulfilled') {
                    dispatch(setProductInCart({ productId }));
                    dispatch(remove_from_wishlist_local(productId));
                }
            });
        } else {
            navigate('/login');
        }
    };

    useEffect(() => {
        if (successMessage) {
            toast.success(successMessage);
            dispatch(messageClear());
        }
    }, [successMessage, dispatch]);

    const handleCardClick = (slug) => {
        navigate(`/product/details/${slug}`);
    };

    return (
        <div className="w-full flex flex-col items-center">
            {wishlist.length > 0 ? (
                <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {wishlist.map((product) => (
                        <div key={product.productId} onClick={() => handleCardClick(product.slug)} className="border group hover:-mt-3 bg-white transition-all duration-1000 hover:shadow-md hover:-translate-y-2 hover:bg-blue-100">
                            <div className="relative overflow-hidden">
                                <img className="sm:h-full w-full h-[270px] object-cover" src={product.image} alt={product.title} />
                            </div>
                            <div className="w-full p-4 flex flex-col gap-1">
                                <h2
                                    className="text-lg font-semibold text-gray-800 truncate"
                                    title={product.title}
                                >
                                    {product.title}
                                </h2>
                                <div className="text-sm text-gray-500 line-through">
                                    Ksh. {product.price.toLocaleString()}
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="text-lg font-bold text-green-600">
                                        Ksh.{' '}
                                        {(
                                            (product?.price ?? 0) -
                                            Math.floor(((product?.price ?? 0) * (product?.discount ?? 0)) / 100)
                                        ).toLocaleString()}
                                    </div>
                                    <div className="flex items-center mt-1">
                                        <Ratings ratings={product.rating} />
                                    </div>
                                </div>

                                {cartProductPresence?.[product.productId] ? (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate('/cart');
                                        }}
                                        className="mt-2 bg-green-400 hover:bg-green-600 text-white font-bold text-sm px-4 py-2 rounded flex items-center gap-2 justify-center transition-all cursor-pointer"
                                    >
                                        <MdShoppingCartCheckout size={24} /> CHECKOUT
                                    </button>
                                ) : (
                                    <button
                                        onClick={(e) => add_cart(e, product.productId)}
                                        className="mt-2 bg-lime-400 hover:bg-lime-600 text-white font-bold text-sm px-4 py-2 rounded flex items-center gap-2 justify-center transition-all cursor-pointer"
                                    >
                                        <MdShoppingCart size={24} /> ADD TO CART
                                    </button>
                                )}

                                <button
                                    onClick={() => dispatch(remove_wishlist(product.id))}
                                    className="mt-2 bg-red-400 text-white hover:bg-red-600 py-2 px-4 text-sm flex items-center justify-center gap-1"
                                >
                                    <FaRegTrashCan size={16} /> REMOVE ITEM
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-gray-600 mt-4">
                    <MdFavoriteBorder className="text-6xl text-gray-400 mb-4" />
                    <h2 className="text-2xl font-semibold">Your Wishlist is Empty</h2>
                    <p className="text-lg text-gray-500 mt-2">Looks like you haven’t added anything yet.</p>
                    <Link to="/shop" className="mt-6 px-6 py-3 bg-red-400 text-white rounded-lg text-lg shadow-md hover:bg-red-600 transition-all">
                        Browse Products
                    </Link>
                </div>
            )}
        </div>
    );
};

export default Wishlist;

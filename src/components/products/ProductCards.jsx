import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdShoppingCart, MdShoppingCartCheckout } from 'react-icons/md';
import Ratings from '../Ratings';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import {
    add_to_cart,
    messageClear,
    get_cart_and_wishlist_counts,
    setProductInCart,
    remove_from_wishlist_local,
} from '../../store/reducers/cart.reducer';

const ProductCards = ({ styles, products }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { userInfo } = useSelector((state) => state.auth);
    const { cartProductPresence, successMessage, errorMessage } = useSelector(
        (state) => state.cart
    );

    // Add product to cart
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
                // On success, optimistically mark the product as in cart
                if (res.meta.requestStatus === 'fulfilled') {
                    dispatch(setProductInCart({ productId }));
                     dispatch(remove_from_wishlist_local(productId));
                }
            });
        } else {
            navigate('/login');
        }
    };

    // Show toast messages
    useEffect(() => {
        if (successMessage) {
            toast.success(successMessage);
            dispatch(messageClear());
        }
        if (errorMessage) {
            toast.error(errorMessage);
            dispatch(messageClear());
        }
    }, [successMessage, errorMessage, dispatch]);

    // Fetch per-product cart presence
    useEffect(() => {
        if (userInfo && products?.length) {
            products.forEach((p) => {
                dispatch(
                    get_cart_and_wishlist_counts({
                        userId: userInfo.id,
                        productId: p.productId,
                    })
                );
            });
        }
    }, [userInfo, products, dispatch]);

    const handleCardClick = (slug) => {
        navigate(`/product/details/${slug}`);
    };

    return (
        <div>
            <div
                className={`w-full grid ${styles === 'grid'
                    ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                    : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                    } gap-3`}
            >
                {products.map((p, i) => (
                    <div
                        key={i}
                        onClick={() => handleCardClick(p.slug)}
                        className={`cursor-pointer flex transition-all duration-1000 hover:shadow-md hover:-translate-y-2 hover:bg-blue-100 ${styles === 'grid'
                            ? 'flex-col justify-start items-start'
                            : 'justify-start items-center md-lg:flex-col md-lg:justify-start md-lg:items-start'
                            } w-full gap-4 bg-white rounded-md`}
                    >
                        {/* Image */}
                        <div
                            className={
                                styles === 'grid'
                                    ? 'w-full relative group h-[210px] md:h-[270px] xs:h-[170px] overflow-hidden'
                                    : 'md-lg:w-full relative group h-[210px] md:h-[270px] overflow-hidden'
                            }
                        >
                            <img
                                className="h-[240px] md:h-[270px] rounded-md lg:h-[300px] xs:h-[170px] w-full object-cover"
                                src={p.images[0]}
                                alt={p.title}
                            />
                        </div>

                        {/* Product Details */}
                        <div className="w-full p-4 flex flex-col gap-1">
                            <h2
                                className="text-lg font-semibold text-gray-800 truncate"
                                title={p.title}
                            >
                                {p.title}
                            </h2>
                            <div className="text-sm text-gray-500 line-through">
                                Ksh. {p.price.toLocaleString()}
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="text-lg font-bold text-green-600">
                                    Ksh.{' '}
                                    {(
                                        (p?.price ?? 0) -
                                        Math.floor(((p?.price ?? 0) * (p?.discount ?? 0)) / 100)
                                    ).toLocaleString()}
                                </div>
                                <div className="flex items-center mt-1">
                                    <Ratings ratings={p.rating} />
                                </div>
                            </div>

                            {cartProductPresence?.[p.productId] ? (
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
                                    onClick={(e) => add_cart(e, p.productId)}
                                    className="mt-2 bg-red-400 hover:bg-red-600 text-white font-bold text-sm px-4 py-2 rounded flex items-center gap-2 justify-center transition-all cursor-pointer"
                                >
                                    <MdShoppingCart size={24} /> ADD TO CART
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductCards;

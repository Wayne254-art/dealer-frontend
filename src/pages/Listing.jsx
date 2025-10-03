import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { BsFillGridFill } from 'react-icons/bs'
import { FaThList } from 'react-icons/fa'
import ListingCards from '../components/listings/ListingCards'
import { get_listings, hero_listing_filter, price_range_listing, query_listings } from '../store/reducers/home.reducers'
import Pagination from '../components/Pagination'
import SearchListing from '../components/SearchListing'
import { useLocation } from 'react-router-dom'

const Listing = () => {

    const { listings, totalFilteredListings, priceRange, perPage } = useSelector(state => state.home)

    const dispatch = useDispatch()
    const [pageNumber, setPageNumber] = useState(1)
    const [styles, setStyles] = useState('grid')
    const [state, setState] = useState({ values: [priceRange.low, priceRange.high] })
    // const [rating, setRating] = useState('')
    const [sortPrice, setSortPrice] = useState('')
    const [showCompareCheckboxes, setShowCompareCheckboxes] = useState(false);
    const location = useLocation();

    useEffect(() => {
        dispatch(get_listings())
    }, [dispatch])

    useEffect(() => {
        dispatch(price_range_listing())
    }, [dispatch])

    useEffect(() => {
        setState({
            values: [priceRange.low, priceRange.high === priceRange.low ? priceRange.high + 1 : priceRange.high]
        })
    }, [priceRange])

    useEffect(() => {
        dispatch(
            query_listings({
                low: state.values[0],
                high: state.values[1],
                sortPrice,
                // rating,
                pageNumber
            })
        )
    }, [state.values, sortPrice, pageNumber, dispatch])

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const type = queryParams.get('type');

        console.log('Type from URL:', type);

        if (type) {
            dispatch(hero_listing_filter(type));
        }
    }, [dispatch, location.search])

    // const resetRating = () => {
    //     setRating('')
    //     dispatch(
    //         query_listings({
    //             low: state.values[0],
    //             high: state.values[1],
    //             rating,
    //             sortPrice,
    //             pageNumber
    //         })
    //     )
    // }

    return (
        <div className='w-full flex justify-center'>
            <div className='w-[90%] mx-auto p-4 my-6'>
                <div>
                    <SearchListing setShowCompareCheckboxes={setShowCompareCheckboxes} showCompareCheckboxes={showCompareCheckboxes} />
                </div>
                <div className='flex justify-between items-center'>
                    <h2 className='text-xl font-bold text-gray-900'>{totalFilteredListings} Results</h2>
                    <div className='flex flex-row items-center gap-3'>
                        <select onChange={(e) => setSortPrice(e.target.value)} className='py-2 px-4 border outline-0 text-gray-900 font-semibold rounded-md items-center cursor-pointer' name='' id=''>
                            <option value=''>Sort By</option>
                            <option value='low-to-high'>Low to High Price</option>
                            <option value='high-to-low'>High to Low Price</option>
                        </select>
                        <div className='hidden lg:flex flex-row items-start justify-center gap-2'>
                            <div onClick={() => setStyles('grid')} className={`p-2 ${styles === 'grid' && 'bg-slate-300'} text-slate-600 hover:bg-slate-300 cursor-pointer rounded-sm`}>
                                <BsFillGridFill size={24} />
                            </div>
                            <div onClick={() => setStyles('list')} className={`p-2 ${styles === 'list' && 'bg-slate-300'} text-slate-600 hover:bg-slate-300 cursor-pointer rounded-sm`}>
                                <FaThList size={24} />
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <ListingCards listings={listings} styles={styles} showCompareCheckboxes={showCompareCheckboxes} />
                </div>
                <div>
                    {
                        totalFilteredListings > perPage && <Pagination pageNumber={pageNumber} setPageNumber={setPageNumber} totalItem={totalFilteredListings} perPage={perPage} showItem={Math.floor(totalFilteredListings / perPage)} />
                    }
                </div>
            </div>
        </div>

    )
}

export default Listing
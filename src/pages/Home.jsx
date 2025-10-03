import React, { useEffect } from 'react'
import HeroSection from '../components/HeroSection'
import { get_listings } from '../store/reducers/home.reducers'
import { useDispatch, useSelector } from 'react-redux'
import PopularListings from '../components/listings/PopularListings';
import FeaturedListings from '../components/listings/FeaturedListings'
import RecommendedListings from '../components/listings/RecommendedListings'

const Home = () => {
    const dispatch = useDispatch()
    const { recommended_listings, popular_listings, featured_listings } = useSelector(state => state.home)

    useEffect(() => {
        dispatch(get_listings())
    }, [dispatch])

    return (
        <div>
            <HeroSection />
            <FeaturedListings listings={featured_listings} />
            <RecommendedListings listings={recommended_listings} />
            <PopularListings listings={popular_listings} />
        </div>
    )
}

export default Home
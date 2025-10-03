import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ScrollListings = ({ featured_listings }) => {
  const navigate = useNavigate();
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [listingsPerRow, setListingsPerRow] = useState(1); // default mobile

  // ✅ update listingsPerRow when screen resizes
  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1536) {
        setListingsPerRow(4); // 2xl
      } else if (window.innerWidth >= 1280) {
        setListingsPerRow(2); // xl
      } else if (window.innerWidth >= 1024) {
        setListingsPerRow(1); // lg
      } else if (window.innerWidth >= 640) {
        setListingsPerRow(2); // sm/md
      } else {
        setListingsPerRow(1); // mobile
      }
    };

    update(); // run once on mount
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // ✅ auto scroll
  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleIndex(prev => (prev + 1) % Math.ceil(featured_listings.length / listingsPerRow));
    }, 3000);
    return () => clearInterval(interval);
  }, [featured_listings, listingsPerRow]);

  const start = visibleIndex * listingsPerRow;
  let currentRowListings = featured_listings.slice(start, start + listingsPerRow);
  if (currentRowListings.length < listingsPerRow) {
    currentRowListings = [
      ...currentRowListings,
      ...featured_listings.slice(0, listingsPerRow - currentRowListings.length)
    ];
  }

  const handleCardClick = (slug) => {
    navigate(`/listing/details/${slug}`);
  };

  return (
    <div className="overflow-hidden mx-4">
      <motion.div
        key={visibleIndex}
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: -100 }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-4 gap-3"
      >
        {currentRowListings.map((l) => (
          <div
            key={l.slug}
            onClick={() => handleCardClick(l.slug)}
            className="flex flex-row bg-white border text-black rounded-lg shadow-lg cursor-pointer w-full transition-all duration-300 ease-in-out transform hover:bg-transparent hover:text-white hover:border"
          >
            <div className='flex flex-row gap-2'>
              <img src={l.images[0]} alt={l.title} className='h-[60px] w-[100px] object-cover rounded-l-lg' />
              <div>
                <h3 className='text-sm font-semibold w-[150px] truncate'>{l.title}</h3>
                <p className='w-[140px] line-clamp-2 overflow-hidden text-ellipsis text-xs'>{l.description}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default ScrollListings;

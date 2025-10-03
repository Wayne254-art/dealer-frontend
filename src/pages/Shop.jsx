import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import useIsMobile from '../hooks/useIsMobile';
import { useDispatch, useSelector } from 'react-redux';
import { get_all_categorys, price_range_product, query_products } from '../store/reducers/home.reducers';
import { Range } from 'react-range';
import { AiFillStar } from 'react-icons/ai';
import { CiStar } from 'react-icons/ci';
import { BsFillGridFill } from 'react-icons/bs';
import { FaThList } from 'react-icons/fa';
import Products from '../components/products/Products';
import ProductCards from '../components/products/ProductCards';

const Shop = () => {
  const [filter, setFilter] = useState(() => window.innerWidth >= 1024);
  const isMobile = useIsMobile();

  const dispatch = useDispatch()
  const { categorys, priceRange, latest_products, products, totalProducts, perPage } = useSelector(state => state.home)

  const [category, setCategory] = useState('')
  const [styles, setStyles] = useState('grid')
  const [state, setState] = useState({ values: [priceRange.low, priceRange.high] })
  const [rating, setRatingQ] = useState('')
  const [sortPrice, setSortPrice] = useState('')
  const [pageNumber, setPageNumber] = useState(1)

  const queryCategory = (e, value) => {
    if (e.target.checked) {
      setCategory(value)
    } else {
      setCategory('')
    }
  }

  useEffect(() => {
    dispatch(get_all_categorys())
    dispatch(price_range_product())
  }, [dispatch])

  useEffect(() => {
    setState({
      values: [priceRange.low, priceRange.high === priceRange.low ? priceRange.high + 1 : priceRange.high]
    })
  }, [priceRange])

  useEffect(() => {
    dispatch(
      query_products({
        low: state.values[0],
        high: state.values[1],
        category,
        rating,
        sortPrice,
        pageNumber
      })
    )
  }, [state.values[0], state.values[1], category, rating, pageNumber, sortPrice, dispatch])

  const resetRating = () => {
    setRatingQ('')
    dispatch(query_products({
      low: state.values[0],
      high: state.values[1],
      category,
      rating: '',
      sortPrice,
      pageNumber
    }))
  }
  return (
    <section className='py-16 bg-gray-100'>
      <div className='w-[90%] h-full mx-auto'>
        <div className={`flex lg:hidden ${!filter ? 'mb-2' : 'mb-0'}`}>
          <button onClick={() => setFilter(!filter)} className='text-center w-full py-2 px-3 bg-red-500 text-white'> Filter Products </button>
        </div>

        <div className='w-full flex flex-wrap'>
          <motion.div initial={false}
            animate={isMobile ? (filter ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }) : { height: 'auto', opacity: 1 }} transition={{ duration: 0.4, ease: 'easeInOut' }} className={`w-full lg:w-4/12 xl:w-3/12 bg-slate-100 rounded-md px-5 py-2 pr-8  overflow-hidden mb-6  lg:h-auto lg:overflow-auto lg:opacity-100 lg:mb-0`}>
            <h2 className='text-xl font-bold mb-2 text-slate-600'>Category</h2>
            <div className='py-2'>
              {
                categorys.map((c, i) => <div className='flex justify-start items-center gap-2 py-1' key={i}>
                  <input checked={category === c.name ? true : false} onChange={(e) => queryCategory(e, c.name)} type="checkbox" id={c.name} />
                  <label className='text-slate-600 block cursor-pointer' htmlFor={c.name}>{c.name}</label>
                </div>)
              }
            </div>
            <div className='py-2 flex flex-col gap-5'>
              <h2 className='text-xl font-bold mb-3 text-slate-600'>Price</h2>
              <Range
                step={1}
                min={priceRange.low}
                max={priceRange.high === priceRange.low ? priceRange.high + 1 : priceRange.high}
                values={state.values}
                onChange={(values) => setState({ values })}
                renderTrack={({ props, children }) => {
                  const { key, ...restProps } = props;
                  return (
                    <div key={key} {...restProps} className='w-full h-[6px] bg-slate-200 rounded-full cursor-default'>
                      {children}
                    </div>
                  );
                }}
                renderThumb={({ props }) => {
                  const { key, ...restProps } = props;
                  return (
                    <div key={key} className='w-[15px] h-[15px] bg-blue-500 rounded-full' {...restProps} />
                  );
                }}
              />
              <div>
                <span className='text-red-500 font-bold text-lg'>Ksh.{Math.floor(state.values[0])} - Ksh.{Math.floor(state.values[1])}</span>
              </div>
            </div>
            <div className='py-3 flex flex-col gap-4'>
              <h2 className='text-xl font-bold mb-3 text-slate-600'>Rating</h2>
              <div className='flex flex-col gap-3'>
                <div onClick={() => setRatingQ(5)} className='text-orange-500 flex justify-start items-start gap-2 text-xl cursor-pointer'>
                  <span><AiFillStar /></span>
                  <span><AiFillStar /></span>
                  <span><AiFillStar /></span>
                  <span><AiFillStar /></span>
                  <span><AiFillStar /></span>
                </div>
                <div onClick={() => setRatingQ(4)} className='text-orange-500 flex justify-start items-start gap-2 text-xl cursor-pointer'>
                  <span><AiFillStar /></span>
                  <span><AiFillStar /></span>
                  <span><AiFillStar /></span>
                  <span><AiFillStar /></span>
                  <span><CiStar /></span>
                </div>
                <div onClick={() => setRatingQ(3)} className='text-orange-500 flex justify-start items-start gap-2 text-xl cursor-pointer'>
                  <span><AiFillStar /></span>
                  <span><AiFillStar /></span>
                  <span><AiFillStar /></span>
                  <span><CiStar /></span>
                  <span><CiStar /></span>
                </div>
                <div onClick={() => setRatingQ(2)} className='text-orange-500 flex justify-start items-start gap-2 text-xl cursor-pointer'>
                  <span><AiFillStar /></span>
                  <span><AiFillStar /></span>
                  <span><CiStar /></span>
                  <span><CiStar /></span>
                  <span><CiStar /></span>
                </div>
                <div onClick={() => setRatingQ(1)} className='text-orange-500 flex justify-start items-start gap-2 text-xl cursor-pointer'>
                  <span><AiFillStar /></span>
                  <span><CiStar /></span>
                  <span><CiStar /></span>
                  <span><CiStar /></span>
                  <span><CiStar /></span>
                </div>
                <div onClick={resetRating} className='text-orange-500 flex justify-start items-start gap-2 text-xl cursor-pointer'>
                  <span><CiStar /></span>
                  <span><CiStar /></span>
                  <span><CiStar /></span>
                  <span><CiStar /></span>
                  <span><CiStar /></span>
                </div>
              </div>
            </div>
            <div className='hidden py-5 lg:flex flex-col gap-4'>
              <Products title="Latest Products" products={latest_products} />
            </div>
          </motion.div>
          <div className='w-full lg:w-8/12'>
            <div className='pl-0 lg:pl-8'>
              <div className='py-2 bg-white mb-10 px-3 rounded-md flex justify-between items-start border'>
                <h2 className='text-lg font-medium text-slate-600'>{totalProducts} Products</h2>
                <div className='flex justify-center items-center gap-3'>
                  <select onChange={(e) => setSortPrice(e.target.value)} className='p-1 border outline-0 text-slate-600 font-semibold' name="" id="">
                    <option value="">Sort By(default)</option>
                    <option value="low-to-high">Low to High Price</option>
                    <option value="high-to-low">High to Low Price</option>
                  </select>
                  <div className='hidden lg:flex justify-center items-start gap-4'>
                    <div onClick={() => setStyles('grid')} className={`p-2 ${styles === 'grid' && 'bg-slate-300'} text-slate-600 hover:bg-slate-300 cursor-pointer rounded-sm`}>
                      <BsFillGridFill />
                    </div>
                    <div onClick={() => setStyles('list')} className={`p-2 ${styles === 'list' && 'bg-slate-300'} text-slate-600 hover:bg-slate-300 cursor-pointer rounded-sm`}>
                      <FaThList />
                    </div>
                  </div>
                </div>
              </div>
              <div className='pb-8'>
                <ProductCards products={products} styles={styles} />
              </div>
              {/* <div>
                {
                  totalProducts > perPage && <Pagination pageNumber={pageNumber} setPageNumber={setPageNumber} totalItem={totalProduct} perPage={perPage} showItem={Math.floor(totalProduct / perPage)} />
                }
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shop;

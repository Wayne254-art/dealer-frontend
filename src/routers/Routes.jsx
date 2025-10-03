
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import About from '../pages/About'
import Shop from '../pages/Shop'
import ProductDetails from '../pages/ProductDetails'
import ProductAds from '../pages/ProductAds'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Shipping from '../pages/Shipping'
import Cart from '../pages/Cart'
import Payment from '../pages/Payment'
import Dashboard from '../pages/Dashboard'
import Index from '../components/dashboard/Index';
import Orders from '../components/dashboard/Orders';
import ConfirmOrder from '../pages/ConfirmOrder';
import Wishlist from '../components/dashboard/Wishlist';
// import ChangePassword from '../components/dashboard/ChangePassword';
import Order from '../components/dashboard/Order';
// import Chat from '../components/dashboard/Chat';
import ProtectUser from '../utils/ProtectUser'
import Chat from '../components/dashboard/Chat'
import Home from '../pages/Home'
import Contact from '../pages/Contact'
import Listing from '../pages/Listing'
import ListingDetails from '../pages/ListingDetails'
import Updates from '../pages/Updates'
import UpdateDetails from '../pages/UpdateDetails'
import Faq from '../pages/Faq'
import OurTeam from '../pages/OurTeam'
import SellerListing from '../pages/SellerListing'
import Dealers from '../pages/Dealers'
import Compare from '../pages/Compare'
import ScrollToTop from '../utils/ScrollToTop'

const MainRoutes = () => {

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/listing' element={<Listing />} />
        <Route path='/listing/details/:slug' element={<ListingDetails />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/updates' element={<Updates />} />
        <Route path='/update/details/:slug' element={<UpdateDetails />} />
        <Route path='/faq' element={<Faq />} />
        <Route path='/team' element={<OurTeam />} />
        <Route path='/dealer' element={<Dealers />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/compare' element={<Compare />} />
        <Route path='/product/details/:slug' element={<ProductDetails />} />
        <Route path='/seller/:slug/listing-ads' element={<SellerListing />} />
        <Route path='/seller/:slug/product-ads' element={<ProductAds />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/shipping' element={<Shipping />} />
        <Route path='/payment' element={<Payment />} />
        <Route path='/order/confirm?' element={<ConfirmOrder />} />

        <Route path='/dashboard' element={<ProtectUser />}>
          <Route path='' element={<Dashboard />}>
            <Route path='' element={<Index />} />
            <Route path='my-orders' element={<Orders />} />
            <Route path='my-wishlist' element={<Wishlist />} />
            <Route path='order/details/:orderId' element={<Order />} />
            {/* <Route path='chage-password' element={<ChangePassword />} /> */}
            <Route path='chat' element={<Chat />} />
            <Route path='chat/:sellerId' element={<Chat />} />
          </Route>
        </Route>
      </Routes>
    </>
  )
}

export default MainRoutes

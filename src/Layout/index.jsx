
import React from 'react'
import Header from '../components/Header'
import Routers from '../routers/Routes'
import Footer from '../components/Footer'

const index = () => {
  return (
    <>
      <div>
        <Header />
        <Routers />
        <Footer />
      </div>
    </>
  )
}

export default index

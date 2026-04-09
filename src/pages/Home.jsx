import React from 'react'
import Carousel from '../component/Carousel'
import HighLight from '../component/HighLight'
import FeaturedProducts from '../component/FeaturedProducts'
import SaleProducts from '../component/SaleProducts'


function Home() {
  return (
    <>
      <section className=''>
        <Carousel />
        <HighLight />
        <FeaturedProducts />
        <SaleProducts />
      </section>
    </>
  )
}

export default Home
import React from 'react'
import './Home.css'
import Hero from '../../components/Hero/Hero'
import Categories from '../../components/Categories/Categories'
import HotDeals from '../../components/HotDeals/HotDeals'
const Home = () => {
  return (
    <div className='home'>
       <Hero />
       <Categories />
       <HotDeals/>
    </div>
  )
}

export default Home
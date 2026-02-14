import React from 'react'
import Hero from '../Components/Hero'
import HomeSections from '../Components/HomeSections'
import WhyWeExist from '../Components/WhyWeExist'

const Home = () => {
  return (
    <div>
        <Hero/>
        <WhyWeExist/>
        <HomeSections/>
    </div>
  )
}

export default Home
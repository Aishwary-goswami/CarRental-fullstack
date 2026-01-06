import React from 'react'
import Hero from '../components/Hero.jsx'
import Featuredsection from "../components/Featuredsection.jsx"
import Banner from '../components/Banner.jsx'
import Testimonial from '../components/Testimonial.jsx'
import Newsletter from "../components/Newsletter.jsx"

const Home = () => {
  return (
    <>
      <Hero/>
      <Featuredsection/>
      <Banner/>
      {/* <Testimonial/> */}
      <Newsletter/>
  
    </>
  )
}

export default Home

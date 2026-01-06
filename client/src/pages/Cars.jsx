import React, { useEffect, useState } from 'react'
import Title from "../components/Title.jsx"
import { assets, dummyCarData } from '../assets/assets.js'
import CarCard from '../components/CarCard.jsx'
import { useSearchParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext.jsx'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'
const Cars = () => {

  // gettiing search params for url
  const [searchParams] = useSearchParams()
  const pickupLocation = searchParams.get('pickupLocation');
  const pickupDate = searchParams.get('pickupDate');
  const returnDate = searchParams.get('returnDate');

  const { cars, axios } = useAppContext();

  const [input, setInput] = useState("");

  const isSearchData = pickupLocation && pickupDate && returnDate;

  const [filteredCars, setFilteredCars] = useState([]);

  const searchCarAvailability = async () => {
    const { data } = await axios.post('/api/bookings/check-availability', { location: pickupLocation, pickupDate, returnDate });

    if (data.success) {
      setFilteredCars(data.availableCars);

      if (data.availableCars.length === 0) {
        toast('No cars Available for now , they will be available soon');

      }
      return null;
    }
  }

  const applyFilter = async () => {
    if (input === '') {
      setFilteredCars(cars);
      return null
    }

    const filtered = cars.slice().filter((car) => {
      return car.brand.toLowerCase().includes(input.toLowerCase()) || car.model.toLowerCase().includes(input.toLowerCase()) || car.category.toLowerCase().includes(input.toLowerCase()) || car.transmission.toLowerCase().includes(input.toLowerCase());
    })

    setFilteredCars(filtered);
  }

  useEffect(() => {
    if (isSearchData) {
      searchCarAvailability();
    }

  }, []);

  useEffect(() => {
    cars.length > 0 && !isSearchData && applyFilter();
  }, [input, cars])

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className='flex flex-col items-center py-20 bg-light max-md:px-4 '>
        <Title title="Available Cars" subtitle="Browse our selection of rentable vehicles available for your next journey ! " />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow '>
          <img src={assets.search_icon} alt="search" className='h-4.5 w-4.5 mr-2 ' />
          <input onChange={(e) => setInput(e.target.value)} value={input} type="text" placeholder='Search by name , model or feature ' className='w-full h-full outline-none text-gray-500' />
          <img src={assets.filter_icon} alt="search" className='h-4.5 w-4.5 ml-2 ' />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='text-gray-500 xl:px-20 max-w-7xl mx-auto '>Showing {filteredCars.length} cars</motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto ">
          {filteredCars.map((car, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              key={index}>
              <CarCard car={car} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Cars

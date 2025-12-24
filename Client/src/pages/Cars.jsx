import React, { useState } from 'react'
import Title from '../components/Title';
import {assets, dummyCarData} from '../assets/assets'
import CarCard from '../components/CarCard';

const Cars = () => {


  const [Input, setInput] = useState('')
  return (
    <div className='mb-15'>
      <div className="flex flex-col items-center py-20 bg-light max-md:px-4">

        <Title title='Available Cars' subtitle="Browse our selection of premium vehicles available for your next adventure"/>

        <div className="flex item-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow">
          <img src={assets.search_icon} alt='' className='w-4.5 h-4.5 mr-2 mt-3.5 flex items-center'/>
          <input onChange={(e)=> setInput(e.target.value)} value={Input} type='text' placeholder='Search by make, model, or features' className='w-full h-full outline-0 text-gray-500'/>
          <img src={assets.filter_icon} alt='' className='w-4.5 h-4.5 ml-2 mt-3.5'/>
          </div> 

      </div>

      <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-10">
        <p className='text-grey-500 xl:px-20 max-w-7xl mx-auto'>Showing {dummyCarData.length}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto">
          {dummyCarData.map((car,index)=>(
            <div key={index} className="">
              <CarCard car={car}/>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Cars
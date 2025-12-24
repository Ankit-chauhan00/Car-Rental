import React, { useState } from 'react'
import Title from '../../components/owner/Title';
import {assets} from '../../assets/assets'
const AddCar = () => {

  const currency = import.meta.env.VITE_CURRENCY;
  const [image, setimage] = useState(null);
  const [car, setcar] = useState({
    brand: '',
    model: '',
    year: 0,
    pricePerDay: 0,
    category:'',
    transmission : '',
    fuel_typr : '',
    seating_capacity: 0,
    location: '',
    description: '',
  })

  const submitHandler = async (e)=>{
    e.preventDefault()
  }

  return (
    <div className='px-4 py-10 md:px-10 flex-1'>
      <Title title="Add new Car" subTitle="Fill in details to list a new car for booking, including pricing, availablity, and car specification"/>


      <form onSubmit={submitHandler} className='flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl'>


        {/* car image */}
        <div className="flex item-center gap-2 w-full">
          <label htmlFor='car-image'>
            <img  className='h-14 rounded cursor-pointer' src={image ? URL.createObjectURL(image) : assets.upload_icon} alt="" />
            <input type="file" id='car-image' accept='image/*'  hidden  onChange={e=>(setimage(e.target.files[0]))}/>
          </label>
          <p className='text-sm text-gray-500'>Upload a picture of your car</p>
        </div>

        {/* car Brand & model */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col w-full">
            <label htmlFor="">Brand</label>
            <input type="text" placeholder='e.g. BMW, Mercedes, Audi ...' required
            className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' 
            value={car.brand}
            onChange={e=>(setcar({...car, brand: e.target.value}))}
            />
          </div>

          <div className="flex flex-col w-full">
            <label htmlFor="">Model</label>
            <input type="text" placeholder='e.g. X5, M3, M4, E-class' required
            className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' 
            value={car.model}
            onChange={e=>(setcar({...car, model: e.target.value}))}
            />
          </div>
        </div>
        {/* car year & price category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="flex flex-col w-full">
            <label htmlFor="">Year</label>
            <input type="number" placeholder='2025' required
            className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' 
            value={car.year}
            onChange={e=>(setcar({...car, year: e.target.value}))}
            />
          </div>
           <div className="flex flex-col w-full">
            <label htmlFor="">Daily price ({currency})</label>
            <input type="number" placeholder='2025' required
            className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' 
            value={car.pricePerDay}
            onChange={e=>(setcar({...car, pricePerDay: e.target.value}))}
            />
          </div>
           <div className="flex flex-col w-full">
            <label htmlFor="">Category</label>
            <select value={car.category} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' onChange={(e)=>{setcar({...car, category: e.target.value})}}>
              <option value="">Select the Category</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Van">Van</option>
            </select>
          </div>
        </div>

        {/* Car transmission, Fuel Type, Seating Capacity */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="flex flex-col w-full">
            <label htmlFor="">Transmission</label>
            <select value={car.transmission} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' onChange={(e)=>{setcar({...car, transmission: e.target.value})}}>
              <option value="">Select the Transmission</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="Semi-Automatic">Semi-Automatic</option>
            </select>
          </div>

           <div className="flex flex-col w-full">
            <label htmlFor="">Fuel Type</label>
            <select value={car.transmission} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' onChange={(e)=>{setcar({...car, transmission: e.target.value})}}>
              <option value="">Select a fuel type</option>
              <option value="Gas">Gas</option>
              <option value="Diesel">Diesel</option>
              <option value="Petrol">Petrol</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
            <div className="flex flex-col w-full">
            <label htmlFor="">Seating Capacity</label>
            <input type="number" placeholder='4' required
            className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' 
            value={car.seating_capacity}
            onChange={e=>(setcar({...car, seating_capacity: e.target.value}))}
            />
          </div>
        </div>


        {/* car location */}
       
          <div className="flex flex-col w-full">
            <label htmlFor="">Location</label>
            <select value={car.location} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' onChange={(e)=>{setcar({...car, location: e.target.value})}}>
              <option value="">Select a location</option>
              <option value="New York">New York</option>
              <option value="Los Angeles">Los Angeles</option>
              <option value="Houston">Houston</option>
              <option value="Chicago">Chicago</option>
            </select>
          </div>

          {/* Car Description */}
            <div className="flex flex-col w-full">
            <label htmlFor="">Description</label>
            <textarea  rows={5} placeholder='e.g A luxury SUV with a spacious interior and a powerful engine.' required
            className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-0' 
            value={car.description}
            onChange={e=>(setcar({...car, description: e.target.value}))}
            />
          </div>


          <button className='flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium w-max cursor-pointer'>
            <img src={assets.tick_icon} alt="" />
            List Your Car
          </button>
      </form>

    </div>
  )
}

export default AddCar
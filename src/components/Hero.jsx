import React, { useState } from 'react'
import { assets } from '../assets/frontend_assets/assets'

function Hero() {
    
  return (
    <>
    <div className='flex border border-gray-500'>
        
        <div className="sm:w-1/2 w-full">
        <div className="flex justify-center items-center  h-full">
            <div className="text-[#414141] flex flex-col gap-3">
                <div className="flex items-center gap-3">
                    <p className=' w-11 h-[2px] bg-[#414141]'></p>
                    <p className='text-base font-medium '>OUR BESTSELLERS</p>
                </div>
                <h1 className='text-5xl'>Latest Arrivals</h1>
                 <div className="flex items-center justify-center  gap-3">
                    <p className='text-base font-semibold '>SHOP NOW</p>
                    <p className=' w-11 h-[2px] bg-[#414141]'></p>
                </div>
            </div>
        </div>

        </div>
        <div className=" sm:w-1/2 w-full">
            <img src={assets.hero_img} alt="img" />
        </div>

    </div>


           
        </>      
  )
}

export default Hero
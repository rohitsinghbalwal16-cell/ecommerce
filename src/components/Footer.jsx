import React from 'react'
import { assets } from '../assets/frontend_assets/assets'
function Footer() {
    return (
        <>
        <div className='flex flex-col items-center justify-between'>
            <div className="flex justify-around items-start py-12 px-8">

                <div className="flex flex-col items-center text-center w-1/3 ">
                    <img className=' ' src={assets.exchange_icon} alt="img" />
                    <h1 className='font-semibold text-base mb-1'>Easy Exchange Policy</h1>
                    <p className='text-sm text-gray-500 '>We offer hassle free exchange policy</p>
                </div>

                <div className="flex flex-col items-center text-center w-1/3 ">
                    <img className=' ' src={assets.quality_icon}alt="img" />
                    <h1 className='font-semibold text-base mb-1'>7 days return Policy</h1>
                    <p className='text-sm text-gray-500 '>We provide 7 days free return Policy</p>
                </div>

                <div className="flex flex-col items-center text-center w-1/3 ">
                    <img className=' ' src={assets.support_img} alt="img" />
                    <h1 className='font-semibold text-base mb-1'>Best Customer Support</h1>
                    <p className='text-sm text-gray-500 '>We provide 24x7 customer support</p>
                </div>


            </div>

            <div className=" flex flex-col justify-center items-center text-3xl">
                <p><b> Subscribe now & get 20% off</b></p>

                <p className=' text-medium text-gray-500 text-[20px] font-semibold'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            </div>

            <div className=" flex  w-[100vw] max-w-lg shadow-lg justify-between border border-gray-300 rounded-md overflow-hidden ">
                <div className='flex justify-between'>
                    <input type="email" placeholder='Enter your email.' className='flex-grow p-4 text-gray-700 bg-white placeholder-gray-700 text-xl border-none' />
                    <div className=" justify-between overflow-hidden  pl-[110px] items-center ">
                    <button type='submit' className='bg-black  text-white text-xl px-10 py-4 '> SUBSCRIBE

                    </button>
                    </div>
                </div>

            </div>


        </div>

        <div className=" flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">

            <div className=" flex flex-col  py-16">
                <img className='w-[200px]' src={assets.logo} alt="img" />
            
            <div className="flex flex-col  text-gray-800 font-semibold">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br />
                Aperiam fugit, provident facilis recusandae asperiores odit <br />
                ut cupiditate incidunt at magni!
                </p>
            </div>
            </div> 

            <div className=" flex flex-col py-16 ">
                <h1 className='text-2xl font-bold'>Company</h1>
                <p className='text-gray-800 font-semibold '>Home</p> 
                <p className='text-gray-800 font-semibold'>About Us</p>
                <p className='text-gray-800 font-semibold'>Delivery</p>
                <p className='text-gray-800 font-semibold'>Privacy Policy</p>
            </div>

            <div className="flex flex-col py-16">
                <h1 className='text-xl font-bold'>GET IN TOUCH</h1>
                <p className=' text-gray-800 font-semibold'>+1-212-456</p>
                <p className='text-gray-800 font-semibold'>contact@onlinestore.com</p>
            </div>

        </div>
            <hr  />
             <p className='py-5 w-full text-sm text-center'>Copyright 2025@ codewareitpvt@onlinestore.com - All Right Reserved.</p>

        

        </>
        
    )
}

export default Footer
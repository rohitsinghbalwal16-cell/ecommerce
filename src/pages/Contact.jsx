import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

function Contact() {
  return (
     <>
    <div className="flex justify-center items-center gap-3">
                    <p className='text-gray-700 text-3xl '> CONTACT <b>US</b></p>
                    <p className=' w-11 h-[2px] bg-[#414141]'></p>
                </div>
                <div className="w-[1000px] justify-center mx-auto ml-20 gap-10 py-20 mr-10 grid grid-cols-2">
                  <img src={assets.contact_img} alt="img" />

                 <div className="py-10">
                  <div className="py-4 text-2xl  font-semibold">
                    <h1>Our Store</h1>
                  </div>

                  <div className="py-4  text-gray-700">
                    <p>IT Park</p>
                    <p>Dehradun</p>
                  </div>
                  <div className="py-4 text-gray-700">
                    <p>+91 6398368809</p>
                    <p>codewareit@gmail.com</p>
                  </div>
                  <div className="py-4 text-2xl font-semibold">
                    <h1>Careers at Codewere</h1>
                  </div>
                  <div className="py-4 text-gray-700">
                    <p>Learn here Earn Anywhere</p>
                  </div>

                  <div className="py-4 font-bold  flex justify-start ">
                    <button className='border border-gray-950 text-gray-900 font-normal py-2 px-4' type='submit'> Explore Jobs</button>
                  </div>
                  </div>
                </div>
 <div className=" flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 text-sm">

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

export default Contact
import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
//import  '../pages/Codewere.css'
import { CiSearch } from "react-icons/ci";
import { VscAccount } from "react-icons/vsc";
import { IoBagHandleOutline } from "react-icons/io5";
import { assets } from '../assets/frontend_assets/assets';



function Navbar() {
  const [visible,setVisible] = useState(false)
  return (

      <div className='flex justify-between items-center py-5'>
        <img  src={assets.logo} className='w-60' alt="img/" />

        <ul className=' hidden sm:flex gap-6  font-bold text-gray-700'>
          <NavLink to='/'className="flex flex-col gap-1 items-center">
          <p>Home</p>
          <hr className='w-1/2 border-none h-[1.5px] hidden bg-gray-700' />
          </NavLink>

            <NavLink to='/about'className="flex flex-col gap-1 items-center">
          <p>About</p>
          <hr className='w-1/2 border-none h-[1.5px] hidden bg-gray-700' />
          </NavLink>

            <NavLink to='/collection'className="flex flex-col gap-1 items-center">
          <p>Collection</p>
          <hr className='w-1/2 border-none h-[1.5px] hidden bg-gray-700' />
          </NavLink>

            <NavLink to='/contact'className="flex flex-col gap-1 items-center">
          <p>Contact Us </p>
          <hr className='w-1/2 border-none h-[1.5px] hidden bg-gray-700' />
          </NavLink>
        </ul>

        <div className="flex items-center gap-6 ">

          <img src={assets.search_icon} alt="" className='w-5 cursor-pointer' />
          <div className='group relative'>
          <img src={assets.profile_icon} alt=""className='w-5 cursor-pointer' />
          <div className="group-hover:block hidden right-0 pt-4 absolute">
            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100">
              <p className='cursor-pointer text-gray-500 hover:text-black'>My Profile</p>
              <p className='cursor-pointer text-gray-500 hover:text-black'>Orders</p>
              <p className='cursor-pointer text-gray-500 hover:text-black'>Logout</p>
            </div>

          </div>
          </div>
          <Link to='/cart' className='relative'>
          <img src={assets.cart_icon} alt=""className='w-5 cursor-pointer' />
          <p className=' absolute bottom-[-5px] right-[-5px] bg-black text-white rounded-full text-[12px] w-4 text-center leading-4'>0</p>
          </Link>
          

          </div>
        
        
        </div>
  
  )
}

export default Navbar;
import React from 'react'

function Title({t1,t2}) {
  return (
        <div className=" flex flex-col justify-center items-center text-3xl">
            <p>{t1} <b>{t2}</b></p>
             
             <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'></p>
             <p className='text-[20px] fomt-semibold'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Mollitia ratione earum dolore explicabo</p>           
        </div>   )
}

export default Title
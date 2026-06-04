import React from 'react'
import { products } from '../assets/frontend_assets/assets'
import ProductItem from '../components/Productitem'

function Collection() {

   const toggleSubCategory = (e) => {
    const value = e.target.value;
    //console.log(value)
    setSubCategory((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
  
    );
  };

  

  

  return (
    <>
     <div className="flex justify-between mb-3">
       <div className="flex justify-center items-center gap-3">
        <p className='text-gray-700 text-2xl  '> ALL <b>COLLECTION</b></p>
        <p className=' w-11 h-[2px] bg-[#414141]'></p>
      </div>
        <div className=''>
          <select
            className='border-2 border-gray-300 text-sm px-2'
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>
     </div>
    <div className="flex gap-3 justify-center ">
        <div className="">
        <div className="font-bold text-gray-700 text-xl">
          <p>FILTER</p>
        </div>
        <div className="border w-60 border-gray-300 pl-5 py-3 my-5">
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <label>
              <input type="checkbox" className='w-3' value="Men" /> Men
            </label>
            <label>
              <input type="checkbox" className='w-3' value="Women" /> Women
            </label>
            <label>
              <input type="checkbox" className='w-3' value="Kids" /> Kids
            </label>
          </div>
        </div>

        <div className="border w-60 border-gray-300 pl-5 py-3 my-5">
          <p className='mb-3 text-sm font-medium'>SEARCH</p>
          <input
            type="text"
            className='w-full px-2 py-1 border border-gray-400'
            placeholder='Search products...'

          />
        </div>


        <div className={"border w-60 border-gray-300 pl-5 py-3 my-5  ${showFilter ? '' : 'hidden'} sm:block"}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <label>
              <input type="checkbox" className='w-3' value="Topwear" onChange={toggleSubCategory} /> Topwear
            </label>
            <label>
              <input type="checkbox" className='w-3' value="Bottomwear" onChange={toggleSubCategory} /> Bottomwear
            </label>
            <label>
              <input type="checkbox" className='w-3' value=" Winterwear" onChange={toggleSubCategory} />  Winterwear
            </label>
          </div>

        </div>



      
      </div>


      <div className='grid grid-cols-5 gap-3'>

        {
          products.map((i, index) => (
            <ProductItem key={i._id} id={i._id} image={i.image} name={i.name} price={i.price} />
          ))
        }
      </div>
    </div>
    </>

  )
}

export default Collection
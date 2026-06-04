import React from 'react'
import Title from './Title'
import Title2 from './Title2'
import { products } from '../assets/frontend_assets/assets'
import ProductItem from './Productitem'




function Collection() {
  return (
    <div>
          <Title t1="LATEST"  t2="COLLECTION" />
          
        <div className="flex   justify-around  p-4">
            <div className=" grid grid-cols-5 gap-5 p-4">

              {products.slice(0,10).map((index,key)=>(
                <ProductItem id={index._id} image={index.image} name={index.name} price={index.price} />
              ))}
            </div>
            
            
        </div>
        


        <Title2 t1="BEST" t2="SELLERS"/>

        <div className="flex  flex-col items-center   justify-between   p-4">
            <div className=" grid grid-cols-5 gap-x-4 py-4">
          
                {products. slice(0,5).map((item, index) => (
                    <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
                ))}
            </div>
            </div>
            
            </div>
    
  )
}

export default Collection
import React from 'react'
import { products } from '../assets/frontend_assets/assets';
import ProductItem from './ProductItem'

const RelatedProducts = ({category, subCategory}) =>{

    const related = products.filter(
        (item) =>      item.category === category &&
      item.subCategory === subCategory

    )
  return (
    <>
<div className="my-20">
    <div className="text-center text-3xl py-2">
        <h1>RELATED PRODUCTS</h1>
    </div>
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
    {related.slice(0,5).map((item, index) => (
        <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
    ))}
</div>
    </div>

</>
  )
}

export default RelatedProducts

import { useParams } from 'react-router-dom'
import React, { useContext, useEffect, useState } from 'react'
import { products } from '../assets/frontend_assets/assets'
import ProductItem from './Productitem'

function Product() {
    const { id } = useParams()
    const [data, setData] = useState(false);

    const fetchProduct = () => {
        let p = products.find(i => i.id == id) 
        setData(p)
    }

    useEffect(() => {
        fetchProduct()
    }, [])
  return (
    <>
            <div>Product : {id}</div>

            {
                <ProductItem image={data.image} title={data.title} price={data.price} id={data.id} />
            }
        </>
  ) 
}

export default Product
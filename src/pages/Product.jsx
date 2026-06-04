import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets, products } from '../assets/frontend_assets/assets'
import RelatedProducts from '../components/RelatedProducts'

const Product = () => {
  const { productId } = useParams();
  const productData = products.find(
    (item) => item._id.toString() === productId.toString()
  );
  const [selectedImage, setSelectedImage] = useState(productData?.image[0])

  useEffect(() => {
    setSelectedImage(productData?.image[0]);
  }, [productId, productData]);

  const [selectedSize, setSelectedSize] = useState('');
  if (!productData) return <h1 className=' text-2xl font-bold '> Product Not Found</h1>

  const [activeTab, setActiveTab] = useState('description');

  return (
    <>
      <div className="flex flex-col md:flex-row gap-8 p-8">

        <div className="flex gap-4">
          <div className="flex flex-col gap-4">
            {productData.image.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={productData.name}
                className={`w-20 cursor-pointer border ${selectedImage === img
                    ? 'border-orange-500'
                    : 'border-gray-300'
                  }`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>

          <div>
            <img src={selectedImage} alt={productData.name} className='w-96 object-cover' />
          </div>

        </div>

        <div className="max-w-md">
          <h1 className=' text-3xl font-semibold mb-2'>{productData.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-orange-500">★★★★☆</span>
            <span className="text-gray-500">({productData.reviews || 123})</span>
          </div>

          <h2 className='text-2xl font-bold mb-4 '>${productData.price}</h2>
          <p className='text-gray-700 mb-6'>{productData.description}</p>

          <div className="mb-6">
            <p className='font-medium mb-2'> Select Size</p>
            <div className="flex gap-2">
              {['S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border ${selectedSize === size ? 'border-orange-500' : 'border-gray-300'
                    } rounded cursor-pointer hover:border-orange-500`}
                >
                  {size}
                </button>
              ))}


            </div>
          </div>
          <button className='bg-black text-white px-6 py-3 rounded hover:bg-gray-800'>
            ADD TO CART
          </button>

          <p className='text-gray-600 py-7 text-md'>100% original product. <br></br>

            Cash on delivery is available on this product.<br></br>

            Easy return and exchange policy within 7 days</p>

        </div>

      </div>

      <div className="mt-8">

        <div className="border-b border-gray-300 mb-4 flex">
          <button
            className={`px-4 py-2 ${activeTab === 'description' ? 'border-b-2 border-black font-semibold' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Description
          </button>
          <button
            className={`px-4 py-2 ${activeTab === 'reviews' ? 'border-b-2 border-black font-semibold' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews ({productData.reviews || 0})
          </button>
        </div>


        <div className="p-4 border border-gray-300 rounded">
          {activeTab === 'description' && (
            <p className="text-gray-700">{productData.description}</p>
          )}
          {activeTab === 'reviews' && (
            <div className="text-gray-700 space-y-2">
              {Array.from({ length: productData.reviews || 0 }).map((_, idx) => (
                <p key={idx}>⭐ Review {idx + 1}: Lorem ipsum dolor sit amet.</p>
              ))}
            </div>
          )}
        </div>
      </div>

      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />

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
      <hr />
      <p className='py-5 w-full text-sm text-center'>Copyright 2025@ codewareitpvt@onlinestore.com - All Right Reserved.</p>


    </>
  )
}

export default Product
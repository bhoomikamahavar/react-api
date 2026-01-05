import React, { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'

const ProductView = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const location = useLocation();

  const fetchProduct = async () => {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const json = await res.json();
    setItem(json);
  }
  useEffect(() => {
    fetchProduct();
  });

  if (!item)
    return (
      <h2 className="text-center text-xl mt-20">Loading...</h2>
    );

  const shareMessage =
`Product: ${item.title}
Description: ${item.description}
Price: ${item.price}
Category: ${item.category}
Check it product: ${window.location.origin + location.pathname}`;

  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex justify-center">
        <div className="bg-white shadow-xl p-6 rounded-xl max-w-3xl w-full">
          <Link to="/" className="text-white bg-green-500 mb-4 inline-block px-4 py-2 rounded">Back</Link>
          <div className="flex flex-col md:flex-row gap-6">
            <img src={item.thumbnail} alt="image" className="w-full md:w-1/2 rounded object-contain" />
            <div>
              <h1 className="text-3xl font-bold">{item.title}</h1>
              <p className="text-gray-700 mt-3">{item.description}</p>
              <p className="mt-4 text-lg">
                <span className="font-semibold">Category</span>{item.category}
              </p>
              <p className="text-2xl font-bold mt-3">{item.price}</p>
              <div className="mt-6 flex gap-4 items-center">
                <button className="px-6 py-2 bg-green-600 text-white rounded-lg">Buy Now</button>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flexitems-center gap-2 px-4 py-2 rounded-lg text-white bg-green-500">Share
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="32" height="32">
                    <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z" />
                  </svg></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductView
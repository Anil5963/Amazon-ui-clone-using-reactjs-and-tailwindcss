import React, { useState, useEffect } from 'react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import StarIcon from '@mui/icons-material/Star';
import StarHalfIcon from '@mui/icons-material/StarHalf';
import StarOutlineIcon from '@mui/icons-material/StarOutline';
import Utensils from '../../assets/utensils.jpg'
import { useDispatch } from 'react-redux';
import { updateCart } from '../../feature/cart/cart'



function Product() { 
    const dispatch = useDispatch()

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("/data/product.json") // path inside public folder OR via import
            .then((res) => res.json())
            .then((data) => setProducts(data.products))
            .catch((err) => console.error("Error loading JSON:", err));
    }, []);

    const updateCartHandler = (product) => {
        console.log("Add to cart clicked")
        dispatch(updateCart({
            id: product.id,
            name: product.name,
            description: product.description,
            price: product.price,
            image: product.image,
            company: product.company,
            quantity: 1
        }))
    }

    return (
        <div className='w-full bg-gray-900 h-full'>
            <div className='flex justify-between items-center h-10 px-5 bg-gray-800'>
                <p className='text-sm'>1-16 of over 9,000 results for "home and kitchen"</p>
                <p className='flex justify-center items-center text-xs border-2 border-white p-1 h-6 w-32 rounded-xl'>Sort by: Featured <KeyboardArrowDownIcon sx={{ fontSize: 14 }} /></p>
            </div>

            <div className='flex '>
                {/* left  */}
                <div className='flex flex-col w-[20rem] pl-5'>
                    <div className='flex flex-col h-18 w-full justify-center'>
                        <p>Recently used filters</p>
                        <div className='flex'>
                            <div><StarIcon sx={{ color: 'orange' }} /></div>
                            <div><StarIcon sx={{ color: 'orange' }} /></div>
                            <div><StarIcon sx={{ color: 'orange' }} /></div>
                            <div><StarIcon sx={{ color: 'orange' }} /></div>
                            <div><StarOutlineIcon sx={{ color: 'orange' }} /></div>
                            <p className='text-sm pl-2 pt-1'>& up</p>
                        </div>
                    </div>

                    {/* filters  */}
                    <div className='flex flex-col '>
                        <p className='text-base font-bold'>Department</p>
                        <p className='text-base'>Home & Kitchen</p>
                        <div className='flex flex-col pl-3'>
                            <p className='text-base'>Kitchen Utensils & Gadgets</p>
                            <p className='text-base'>Kitchen & Table Linens</p>
                            <p className='text-base'>Kitchen Storage & Organization</p>
                            <p className='text-base'>Dining & Entertaining</p>
                            <p className='text-base'>Window Treatments</p>
                        </div>
                    </div>

                    {/* customer reviews  */}

                    <div className='flex flex-col pt-5 '>
                        <p className='text-base font-bold'>Customer Reviews</p>
                        <div className='flex'>
                            <div><StarIcon sx={{ color: 'orange' }} /></div>
                            <div><StarIcon sx={{ color: 'orange' }} /></div>
                            <div><StarIcon sx={{ color: 'orange' }} /></div>
                            <div><StarIcon sx={{ color: 'orange' }} /></div>
                            <div><StarOutlineIcon sx={{ color: 'orange' }} /></div>
                            <p className='text-sm pl-2 pt-1'>& up</p>
                        </div>
                    </div>

                    {/* price range  */}
                    <div className='pt-5 flex flex-col gap-2 '>
                        <p className='font-bold'>Price</p>
                        <p className='font-bold'>$0-$30,400+</p>
                        <input type="range" className='w-40 h-2 accent-orange-500' />
                    </div>
                </div>

                {/* right  */}
                <div className='w-[76rem] pr-5'>
                    <div className='flex flex-col h-18 justify-center'>
                        <p className='text-lg font-bold'>Results</p>
                        <p className='text-sm'>Check each product page for other buying options. Price and other details may vary based on product size and color.</p>
                    </div>

                    {/* product image, description and price */}

                    {products.map((product, index) => (
                        <div className='flex pl-5 h-50 mb-5' key={index}>
                        <div className='h-50 w-50 flex justify-center items-center'>
                            <img src={product.image} className='object-cover' />
                        </div>
                        <div className='pl-5'>
                            <p className='text-lg font-bold h-16 '>{product.description} <br/> {product.name}</p>

                            <div className='flex h-8 items-center'>
                                <p className='text-xs pr-2 pt-1'>{product.stars}</p>
                                <div><StarIcon sx={{ color: 'orange', fontSize: 14 }} /></div>
                                <div><StarIcon sx={{ color: 'orange', fontSize: 14 }} /></div>
                                <div><StarIcon sx={{ color: 'orange', fontSize: 14 }} /></div>
                                <div><StarIcon sx={{ color: 'orange', fontSize: 14 }} /></div>
                                <div><StarHalfIcon sx={{ color: 'orange', fontSize: 14 }} /></div>
                                <div> <KeyboardArrowDownIcon sx={{ fontSize: 16 }} /> </div>
                                <p className='text-xs pl-2 pt-1 text-blue-700'>{product.reviews}</p>
                            </div>

                            <p>No featured offers available</p>
                            <div className='flex gap-2'>
                                <p className='text-base font-bold'>$ {product.price} </p>
                                <p className='text-blue-700 text-sm font-bold'>(1 new offer)</p>
                            </div>

                            <button className='mt-2 flex justify-center items-center bg-orange-600 hover:bg-orange-800 cursor-pointer text-white text-base font-bold px-4 py-2 rounded-2xl' onClick={() => updateCartHandler(product)}>Add to cart</button>
                        </div>
                    </div>
                    ))}

                </div>
            </div>
        </div>
    )
}

export default Product
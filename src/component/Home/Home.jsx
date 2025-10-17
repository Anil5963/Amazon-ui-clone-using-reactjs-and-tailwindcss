import React, { useState, useEffect } from 'react'
import HeroSection from '../../assets/herosection.jpg'
import HeroSection1 from '../../assets/herosection1.webp'
import HeroSection2 from '../../assets/herosection2.webp'
import HeroSection3 from '../../assets/herosection3.webp'
import HeroSection4 from '../../assets/herosection4.jpg'
import Utensils from '../../assets/utensils.jpg'
import Utensils1 from '../../assets/utensils1.jpg'
import Utensils2 from '../../assets/utensils2.jpg'
import Utensils3 from '../../assets/utensils3.jpg'
import { useNavigate } from 'react-router-dom'

function Home() {

    const [index, setIndex] = useState(0)
    const heroes = [HeroSection, HeroSection1, HeroSection2, HeroSection3, HeroSection4]

    const navigate = useNavigate()
    const productPageHandler = (e) => {
        navigate('/product') 
    }


    useEffect(() => {
        const interval = setInterval(() => {
            setIndex(prev => (prev + 1) % heroes.length)
        }, 4000);

        return () => clearInterval(interval)
    }, [])

    return (
        <div>
            {/* Herosection  */}
            <div className='relative h-[700px] w-full'>
                <img src={heroes[index]} className='h-full w-full object-cover' />
            </div>

            {/* Product list  */}

            <div className='h-[960px] bg-black'>
                <div className='grid grid-cols-4 ml-4 gap-y-8 mr-6 absolute top-96 justify-between mb-8 '>


                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3' onClick={productPageHandler}>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                    <div className='flex flex-col gap-4  ml-5 bg-gray-700 py-3'>
                        <div className='flex ml-3 '>
                            <p className='text-lg font-bold'>New home arrivals under $150</p>
                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils} className='h-32 w-40' />
                                <p className='text-sm'>Rice Cooker</p>
                            </div>
                            <div>
                                <img src={Utensils1} className='h-32 w-40' />
                                <p className='text-sm'>Stores</p>
                            </div>

                        </div>

                        <div className='flex gap-3 mx-3'>
                            <div>
                                <img src={Utensils2} className='h-32 w-40' />
                                <p className='text-sm'>Oven</p>
                            </div>
                            <div>
                                <img src={Utensils3} className='h-32 w-40' />
                                <p className='text-sm'>Plates</p>
                            </div>

                        </div>

                        <div className=' mx-3 mb-2'>
                            <p className='text-blue-700 text-sm'>See all deals</p>
                        </div>


                    </div>

                </div>
            </div>

            <div className='flex flex-col items-center justify-center h-36 bg-gray-800 gap-2 pt-5'>
                <p className='text-2xl font-bold'>See personalized recommendations</p>
                <button className='py-2 px-20 font-bold bg-yellow-600 rounded-2xl'>Sign in</button>
                <div className='flex text-sm gap-1'>
                    <p>New customer? </p>
                    <p className='text-blue-700'> Start here.</p>
                </div>
            </div>
        </div>
    )
}

export default Home
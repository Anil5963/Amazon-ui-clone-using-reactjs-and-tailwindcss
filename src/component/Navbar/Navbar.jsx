import React from 'react'
import AmazonLogo from '../../assets/amazon_logo.png'
import LocationOnIcon from '@mui/icons-material/LocationOn';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SearchIcon from '@mui/icons-material/Search';
import Flag from '../../assets/flag.png'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DehazeIcon from '@mui/icons-material/Dehaze';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {
    const navigate = useNavigate()
    const cartpage = (e) => {
        navigate('/cart')
    }

    const refresh = (e) => {
        navigate("/")
    }

    const carts = useSelector(state => state.cart.carts)
    const totalItems = carts.reduce((total, item) => total + item.quantity, 0);

    return (
        <div>
            {/* navbar  */}
            <div className='flex items-center bg-gray-900 h-14 w-full px-4'>

                {/* amazon_logo */}
                <div className='h-14 max-w-28 -500 mt-3'>
                    <img src={AmazonLogo} alt="logo" className='bg-gray-950 object-cover p-1 outline outline-transparent hover:outline-[1px] hover:outline-gray-300' onClick={refresh} />
                </div>

                {/* location  */}
                <div className='flex h-16 w-24 ml-2'>
                    <div className='mt-5'>
                        <LocationOnIcon />
                    </div>
                    <div className='flex flex-col mt-3'>
                        <p className='text-xs'>Delivery to</p>
                        <p className='font-bold'>USA</p>
                    </div>
                </div>

                {/* search  */}
                <div className='mt-2 h-16 w-[56rem]'>
                    <div className='mt-2 flex h-10 outline outline-transparent hover:outline-[3px] hover:outline-amber-600'>

                        {/* all  */}
                        <div className='flex justify-center items-center text-xs p-1 bg-gray-400 h-10 w-14'>All <KeyboardArrowDownIcon sx={{ fontSize: 12 }} /> </div>
                        <div className='font-xs h-10 w-[50rem]'>
                            <input type="text" placeholder='Search...' className='bg-gray-200 h-full w-full p-4 border-none outline-none' />
                        </div>
                        <div className='flex justify-center items-center text-xs p-1 h-10 w-12 bg-orange-500'>
                            <SearchIcon />
                        </div>
                    </div>
                </div>

                {/* language  */}
                <div className='ml-4 flex justify-center items-center h-16 w-16 '>
                    <img src={Flag} alt="flag" className='h-3 w-5' />
                    <p className='ml-1 text-sm font-bold'>EN<KeyboardArrowDownIcon sx={{ fontSize: 12 }} /></p>
                </div>

                {/* signin  */}
                <div className='ml-2 flex flex-col justify-center h-16 w-32 '>
                    <p className='text-xs'>Hello, signin</p>
                    <p className='text-sm font-bold'>Account & Lists<KeyboardArrowDownIcon sx={{ fontSize: 12 }} /> </p>
                </div>

                {/* order  */}
                <div className='flex flex-col justify-center h-16 w-20'>
                    <p className='text-xs'>Returns</p>
                    <p className='text-sm font-bold'>& Orders</p>
                </div>

                {/* cart  */}
                <div className='pt-5 relative flex flex-col h-16 w-20 cursor-pointer' onClick={cartpage}>
                    <p className='absolute top-1 left-2.5 text-orange-600 text-base font-bold'>{totalItems}</p>
                    <div className='relative flex'>
                        < ShoppingCartIcon sx={{ fontSize: 32 }} />
                        <p className='text-lg font-bold pt-1'>Cart</p>
                    </div>
                </div>
            </div>


            {/* navbar lower section  */}
            <div className='flex items-center h-10 w-full bg-gray-900 px-4 text-base '>
                <ul className='flex gap-6'>
                    <li className='font-bold'> < DehazeIcon sx={{ fontSize: 28, fontWeight: 'bold' }} /> All</li>
                    <li className='font-semibold hover:pt-0.5'>Today's Deals</li>
                    <li className='font-semibold hover:pt-0.5'>Prime Video</li>
                    <li className='font-semibold hover:pt-0.5'>Registry</li>
                    <li className='font-semibold hover:pt-0.5'>Gift Card</li>
                    <li className='font-semibold hover:pt-0.5'>Customer Service</li>
                    <li className='font-semibold hover:pt-0.5'>Sell</li>
                </ul>
            </div>
        </div>
    )
}

export default Navbar
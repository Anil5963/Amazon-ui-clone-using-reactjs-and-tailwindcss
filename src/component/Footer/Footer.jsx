import React from 'react'
import AmazonLogo from '../../assets/amazon_logo.png'
import LanguageIcon from '@mui/icons-material/Language';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import Flag from '../../assets/flag.png'

function Footer() {
    return (
        <div>
            {/* Footer  */}
            <div className='h-36 bg-gray-900'>

                <div className='flex justify-center items-center h-12 w-full bg-gray-700 mt-5'>
                    <p className='text-sm font-semibold'>Back to top</p>
                </div>

            </div>

            <div className='flex gap-25 h-64 w-full px-50 bg-gray-900'>
                <div className='flex flex-col gap-1 sm:gap-0.5'>
                    <p className='text-lg font-bold'>Get to Know Us</p>
                    <p className='text-sm'>Careers</p>
                    <p className='text-sm'>Blog</p>
                    <p className='text-sm'>About Amazon</p>
                    <p className='text-sm'>Investor Relations</p>
                    <p className='text-sm'>Amazon Devices</p>
                    <p className='text-sm'>Amazon Science</p>
                </div>

                <div className='flex flex-col gap-1'>
                    <p className='text-lg font-bold'>Make Money with Us</p>
                    <p className='text-sm'>Sell products on Amazon</p>
                    <p className='text-sm'>Sell on Amazon Business</p>
                    <p className='text-sm'>Sell apps on Amazon</p>
                    <p className='text-sm'>Become an Affiliate</p>
                    <p className='text-sm'>Advertise Your Products</p>
                    <p className='text-sm'>Self-Publish with Us</p>
                    <p className='text-sm'>Host an Amazon Hub</p>
                </div>

                <div className='flex flex-col gap-1'>
                    <p className='text-lg font-bold'>Amazon Payment Products</p>
                    <p className='text-sm'>Amazon Business Card</p>
                    <p className='text-sm'>Shop with Points</p>
                    <p className='text-sm'>Reload Your Balance</p>
                    <p className='text-sm'>Amazon Currency Converter</p>
                </div>

                <div className='flex flex-col gap-1'>
                    <p className='text-lg font-bold'>Let Us Help You</p>
                    <p className='text-sm'>Amazon and COVID-19</p>
                    <p className='text-sm'>Your Account</p>
                    <p className='text-sm'>Your Orders</p>
                    <p className='text-sm'>Shipping Rates & Policies</p>
                    <p className='text-sm'>Returns & Replacements</p>
                    <p className='text-sm'>Manage Your Content and Devices</p>
                    <p className='text-sm'>Help</p>
                </div>
            </div>

            <div className='flex h-28 w-full bg-black px-30 justify-center items-center gap-20'>
                <div className='h-8 w-20'>
                    <img src={AmazonLogo} />
                </div>
                <div className='flex gap-4'>
                    <div className='flex border-2 border-white gap-1 p-2 h-8 w-32 justify-center items-center'>
                        <LanguageIcon sx={{ fontSize: 18 }} />
                        <p className='pr-5 pl-1 text-sm'>English</p>
                        <UnfoldMoreIcon sx={{ fontSize: 14 }} />
                    </div>
                    <div className='flex h-8 w-32 border-2 border-white gap-2 justify-center items-center'>
                        <p className='text-sm'>$</p>
                        <p className='text-xs'>USD-U.S.Dollar</p>
                    </div>
                    <div className='flex h-8 w-36 border-2 border-white gap-2 justify-center items-center'>
                        <img src={Flag} className='h-4 w-6' />
                        <p className='text-sm'>United States</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
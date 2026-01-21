import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

function Footer() {
  return (
    <div>
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-20'>
        <div className='w-55'>
            <h1 className='text-[#181E4B] font-medium text-[44px]'>Jadoo.</h1>
            <p className='text-[#5E6282]  text-[13px] font-medium'>Book your trip in minute, get full Control for much longer.</p>
        </div>
        <div className='flex items-center justify-between gap-3 '>
            <div>
                <h1 className='text-[#080809] font-medium text-[21px] py-3'>Company</h1>
                <ul className='text-[#5E6282] text-[18px] font-medium'>
                    <li>About</li>
                    <li>Careers</li>
                    <li>Mobile</li>
                </ul>
            </div>
            <div>
                <h1 className='text-[#080809] font-medium text-[21px] py-3'>Contact</h1>
                <ul className='text-[#5E6282] text-[18px] font-medium'>
                    <li>Help/FAQ</li>
                    <li>Press</li>
                    <li>Affilates</li>
                </ul>
            </div>
            <div>
                <h1 className='text-[#080809] font-medium text-[21px] py-3'>More</h1>
                <ul className='text-[#5E6282] text-[18px] font-medium'>
                    <li>Airlinefees</li>
                    <li>Airline</li>
                    <li>Low fare</li>
                </ul>
            </div>
        </div>
        <div className='w-70 '>
            <div className='flex items-center gap-10 py-3'>
                <FaFacebookF className=''/>
                <FaInstagram/>
                <FaTwitter/>
            </div>
            <h1 className='font-medium text-[#5E6282] text-[20px]'>Discover our app</h1>
            <div className='mt-6 flex gap-3'>
                <button className='bg-black px-3 py-2 rounded-full text-white flex items-center gap-1 whitespace-nowrap'><FcGoogle/>GOOGLE PLAY</button>
                <button className='bg-black px-3 py-2 rounded-full text-white flex items-center gap-1 whitespace-nowrap'><FaApple/>Apple Store</button>
            </div>
        </div>
    </div>
        <h1 className='text-center text-[#5E6282]'>All rights reserved@jadoo.co</h1>
    </div>
  )
}

export default Footer
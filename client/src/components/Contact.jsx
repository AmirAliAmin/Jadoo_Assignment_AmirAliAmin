import React from 'react'
import { IoMailOutline } from "react-icons/io5";

function Contact() {
  return (
    <div className='flex items-center justify-center flex-col'>
        <h1 className='text-center font-bold text-[#5E6282] text-[20px] w-[50%]'>Subscribe to get information, latest news and other interesting offers about Jadoo</h1>
        <div className='py-10 w-[50%] flex items-center'>
            <div className='flex items-center gap-1 w-[70%] py-2'>
                <IoMailOutline className='text-[18px] text-[#5E6282]'/>
            <input type="text" placeholder='Your email' />
            </div>
            <button className='bg-[#FF7D68] py-2 text-white px-4 rounded-lg'>Subscribe</button>
        </div>
    </div>
  )
}

export default Contact
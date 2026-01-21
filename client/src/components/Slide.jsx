import React from 'react'
import slide1 from '../assets/slide1.png'
import slide2 from '../assets/slide2.png'
import slide3 from '../assets/slide3.png'
import slide4 from '../assets/slide4.png'
import slide5 from '../assets/slide5.png'

function Slide() {
  return (
    <div className='flex justify-between items-center py-20 overflow-auto gap-10'>
        <img src={slide1} className='w-20' alt="" />
        <img src={slide2} className='w-20' alt="" />
        <img src={slide3} className='w-20' alt="" />
        <img src={slide4} className='w-20' alt="" />
        <img src={slide5} className='w-20' alt="" />
    </div>
  )
}

export default Slide
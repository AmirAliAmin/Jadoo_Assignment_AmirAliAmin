import img1 from '../assets/img1.png'
import img2 from '../assets/img2.jpg'
import img3 from '../assets/img3.png'
import { FaLocationArrow } from "react-icons/fa6";

function Desitnations() {
     const category = [
        {
          _id:1,
          img: img1,
          place: "Rome, Italty",
          price:542,
          days: "28 Days Trip",
        },
        {
          _id:2,
          img: img2,
          place: "London, UK",
          price:4.2,
          days: "10 Days Trip",
        },
        {
          _id:3,
          img: img3,
          place: "Full Europe",
          price:15,
          days: "12 Days Trip",
        },
      ];
  return (
    <div>
        <div className="py-10">
      <div className="text-center">
        <h6 className="font-medium text-[12px] text-[#5E6282]">Top Selling</h6>
        <h2 className="text-[#14183E] font-bold text-[30px]">
          Top Destinations
        </h2>
      </div>
      <div className="flex items-center w-full justify-between flex-wrap md:flex-nowrap py-20">
        {
            category.map((item)=>(
                <div key={item._id} className="flex h-90 md:w-[33%] px-6 flex-col items-center">
                    <img src={item.img} alt="" className="w-full h-[80%] rounded-t-2xl" />
                    <div className="h-[20%] w-full py-4">
                        <div className='flex items-center justify-between px-2'>
                        <h1 className="text-[#5E6282] tetx-[16px] font-medium">{item.place}</h1>
                        <h1 className="text-[#5E6282] tetx-[16px]">${item.price}k</h1>
                        </div>
                        <p className="text-[#5E6282] text-[14px] px-2 flex items-center gap-4 py-2"><FaLocationArrow className='text-black'/>{item.days}</p>
                    </div>
                </div>
            ))
        }
      </div>
    </div> 
    </div>
  )
}

export default Desitnations
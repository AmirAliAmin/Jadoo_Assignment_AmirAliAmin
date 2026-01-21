import React from "react";
import weather from '../assets/weather.png'
import plane from '../assets/plane.png'
import mic from '../assets/mic.png'
import seatting from '../assets/seatting.png'

function Category() {
  const category = [
    {
      _id:1,
      img: weather,
      title: "Calculated Weather ",
      details: "Built Wicket longer admire do barton vanity itself do in it.",
    },
    {
      _id:2,
      img: plane,
      title: "Best Flights",
      details: "Engrossed listening. Park gate sell they west hard for the.",
    },
    {
      _id:3,
      img: mic,
      title: "Local Events",
      details: "Barton vanity itself do in it. Preferd to men it engrossed listening. ",
    },
    {
      _id:4,
      img: seatting,
      title: "Customization",
      details: "We deliver outsourced aviation services for military customers ",
    },
  ];
  return (
    <div className="py-10">
      <div className="text-center">
        <h6 className="font-medium text-[12px] text-[#5E6282]">CATEGORY</h6>
        <h2 className="text-[#14183E] font-bold text-[30px]">
          We Offer Best Services
        </h2>
      </div>
      <div className="flex items-center w-full justify-between flex-wrap md:flex-nowrap py-20">
        {
            category.map((item)=>(
                <div key={item._id} className="flex h-50 md:w-[25%] px-6  flex-col items-center">
                    <img src={item.img} alt="" className="h-20" />
                    <div className="h-20">
                        <h1 className="text-[#1E1D4C] tetx-[16px] font-semibold py-4 text-center">{item.title}</h1>
                        <p className="text-[#5E6282] text-[14px] text-center">{item.details}</p>
                    </div>
                </div>
            ))
        }
      </div>
    </div>
  );
}

export default Category;

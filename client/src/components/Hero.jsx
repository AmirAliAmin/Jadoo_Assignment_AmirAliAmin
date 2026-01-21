import React from "react";
import { IoIosPlayCircle } from "react-icons/io";
import hero from "../assets/Hero.png"

function Hero() {
  return (
    <section className=" flex flex-wrap-reverse items-center justify-between py-10">
      <div className=" w-full md:w-[50%]">
        <h3 className="font-bold text-[16px]  uppercase text-[#DF6951]">
          Best Destinations around the world
        </h3>
        <h1 className="text-[#181E4B] font-extrabold text-[35px] md:text-[50px] lg:text-[70px] tracking-tighter md:leading-18">Travel, enjoy and live a new and full life</h1>
        <p className="text-[#5E6282] text-[12px] md:text-[16px]">Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.</p>
        <div className="mt-5 flex md:gap-3">
            <button className="bg-[#F1A501] rounded-[10px] px-6 py-3 text-[#FFFFFF] text-[14px] font-500 cursor-pointer whitespace-nowrap">Find out more</button>
            <button className="rounded-[10px] px-6 py-3 text-[#5E6282] text-[14px] font-500 flex items-center gap-2 whitespace-nowrap"> <span className="text-[20px] text-[#DF6951]"><IoIosPlayCircle /></span> play Demo</button>
        </div>
      </div>
      <div className="w-full md:w-[50%]">
        <img src={hero} alt="" />
      </div>
    </section>
  );
}

export default Hero;

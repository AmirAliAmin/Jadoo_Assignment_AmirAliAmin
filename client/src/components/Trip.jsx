import React from "react";
import { FaCircleNodes } from "react-icons/fa6";
import { FaPersonSwimming } from "react-icons/fa6";
import { FaCar } from "react-icons/fa6";
import sc from "../assets/sc.jpg";
import { FaLeaf } from "react-icons/fa";
import { CiMap } from "react-icons/ci";
import { FaLocationArrow } from "react-icons/fa6";
import { BsFillBuildingsFill } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa6";
import profile from '../assets/profile.png'

function Trip() {
  return (
    <div className="flex items-center flex-wrap lg:gap-30">
      <div className="md:w-[50%] lg:w-[45%]">
        <h6 className="font-medium text-[16px] text-[#5E6282]">
          Easy and Fast
        </h6>
        <h2 className="text-[#14183E] font-bold text-[30px] lg:text-[50px] lg:leading-14">
          Book your next trip in 3 easy steps
        </h2>
        <div>
          <div className="flex items-center gap-3 w-full py-4">
            <div className="bg-[#F0BB1F] text-white w-18 rounded-lg h-12 flex items-center justify-center">
              <FaCircleNodes />
            </div>
            <div>
              <h1 className="font-bold text-[16px] text-[#5E6282]">
                Choose Destination
              </h1>
              <p className="text-[16px] text-[#84829A]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna,
                tortor tempus.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full py-4">
            <div className="bg-[#F15A2B] text-white w-18 rounded-lg h-12 flex items-center justify-center">
              <FaPersonSwimming />
            </div>
            <div>
              <h1 className="font-bold text-[16px] text-[#5E6282]">
                Make Payment
              </h1>
              <p className="text-[16px] text-[#84829A]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna,
                tortor tempus.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full py-4">
            <div className="bg-[#006380] text-white w-18 rounded-lg h-12 flex items-center justify-center">
              <FaCar />
            </div>
            <div>
              <h1 className="font-bold text-[16px] text-[#5E6282]">
                Reach Airport on Selected Date
              </h1>
              <p className="text-[16px] text-[#84829A]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna,
                tortor tempus.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="md:w-[40%] overflow-hidden md:overflow-visible lg:w-[35%] relative z-100">
         <div className="bg-[#59B1E6] blur-3xl shadow-2xl w-50 h-50 absolute -top-5 -z-10 -right-2">
        </div>
        <div className="rounded-xl bg-white p-4">
          <img src={sc} alt="" className="rounded-xl" />
          <div className="py-5">
            <h1 className="text-[#080809] font-medium text-[18px]">Trip To Greece</h1>
            <p className="text-[#84829A] text-[16px] tracking-wider mt-2">14-29 June | by Robbin joseph</p>
          </div>
          <div className="text-[#84829A] flex items-center gap-10 mb-5">
            <FaLeaf />
            <CiMap />
            <FaLocationArrow />
          </div>
          <div className="flex items-center justify-between">
          <h1 className="text-[#84829A] flex items-center gap-2 text-[16px]">
            <BsFillBuildingsFill />
            24 people going
          </h1>
          <FaRegHeart className="text-[#4152CA]"/>
          </div>
        </div>
        <div className="p-5 absolute -right-20 top-44 bg-white">
            <div className="flex items-center gap-3">
                <img src={profile} alt="" className="w-10 h-10 rounded-full" />
                <div>
                    <p className="text-[#84829A] text-[14px]">Ongoing</p>
                    <p className="text-[#080809] text-[18px]">Trip to rome</p>
                </div>
            </div>
            <p className="text-center mt-2 text-[14px]"><span className="text-[#8A79DF]">40%</span> completed</p>
        </div>
      </div>
    </div>
  );
}

export default Trip;

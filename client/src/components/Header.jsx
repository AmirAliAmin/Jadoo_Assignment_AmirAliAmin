import React, { useState } from "react";
import logo from "../assets/Jadoo.png";
import { MdMenu } from "react-icons/md";
import { MdOutlineCancel } from "react-icons/md";

function Header() {
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <header className="flex items-center justify-between">
      <div className="w-[25%] relative">
        <img src={logo} alt="logo" className=" z-2 " />
        {/* <div className='absolute hidden items-center gap-2 right-35 top-3.5 xl:flex'>
            <span className='bg-orange-400 w-4 rounded-full h-4'></span>
            <span className='bg-orange-400 w-4 rounded-full h-4'></span>
        </div> */}
      </div>
      <div className="md:flex items-center hidden justify-end lg:gap-10 w-[75%]  text-[#212832]">
        <div>
          <ul className=" flex items-center gap-5 lg:gap-10 ">
            <li className="font-400 lg:text-[17px]">Desitnations</li>
            <li className="font-400 lg:text-[17px]">Hotels</li>
            <li className="font-400 lg:text-[17px]">Flights</li>
            <li className="font-400 lg:text-[17px]">Bookings</li>
          </ul>
        </div>
        <div className="flex items-center lg:gap-5">
          <button className="w-25.5 h-10 text-[17px] rounded-[5px] hover:border cursor-pointer ">
            Login
          </button>
          <button className="border w-25.5 h-10 rounded-[5px] text-[17px] cursor-pointer">
            Sign up
          </button>
          <select
            name=""
            id=""
            className="h-10 hidden lg:block rounded-[5px] text-[17px] cursor-pointer"
          >
            <option value="en">EN</option>
          </select>
        </div>
      </div>
      <div>
        <MdMenu
          className="font-bold block md:hidden text-[20px] cursor-pointer"
          onClick={() => setOpenMenu(!openMenu)}
        />
        {openMenu && (
          <div className="fixed border-r border-gray-300 bg-white h-screen inset-0 w-40 px-3 py-6">
            <div className="flex items-center justify-between">
              <img src={logo} alt="" className="w-15" />
              <MdOutlineCancel
                onClick={() => setOpenMenu(false)}
                className="cursor-pointer"
              />
            </div>
            <div className="py-5 flex flex-col justify-between h-full">
              <ul className="space-y-3">
                <li className="py-1 hover:bg-gray-200 cursor-pointer rounded px-1">
                  Desitnations
                </li>
                <li className="py-1 hover:bg-gray-200 cursor-pointer rounded px-1">
                  Hotels
                </li>
                <li className="py-1 hover:bg-gray-200 cursor-pointer rounded px-1">
                  Flights
                </li>
                <li className="py-1 hover:bg-gray-200 cursor-pointer rounded px-1">
                  Bookings
                </li>
              </ul>
              <div className="flex flex-col">
                <button className="py-2 hover:bg-gray-200 cursor-pointer rounded px-1">
                  Login
                </button>
                <button className="py-2 hover:bg-gray-200 cursor-pointer rounded px-1">
                  Sign up
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;

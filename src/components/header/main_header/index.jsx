import React, { useState } from "react";
import logo from "../../../assets/logo.svg";
import { IoMdHeart } from "react-icons/io";
import { FaInbox } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { IoMenu, IoSearch, IoClose } from "react-icons/io5";

const MainHeader = () => {
    const [nav, setNav] = useState();
    const handleClick = () => setNav(!nav);
  const navItems = [
    { name: "КАТАЛОГ", link: "/catalog" },
    { name: "УСЛУГИ", link: "/services" },
    { name: "О НАС", link: "/about" },
    { name: "ДОСТАВКА", link: "/delivery" },
    { name: "ОТЗЫВЫ", link: "/reviews" },
    { name: "ОБУЧЕНИЕ", link: "/study" },
    { name: "КОНТАКТЫ", link: "/contact" },
  ];
  return (
    <div className="relative max-w-[1120px] mx-auto px-[16px] xl:px-0 text-[14px] z-999">
      <div className="flex items-center justify-between">
        <div className="opacity-80 hidden md:flex items-center gap-[6px]">
          <IoSearch className="text-[20px]" />
          <input type="text" placeholder="ПОИСК" />
        </div>
        <a
          href="#"
          className="w-[120px] md:w-[230px] sm:ml-[-90px] lg:ml-[-170px]"
        >
          <img src={logo} alt="logo" />
        </a>
        <div className="flex items-center gap-[12px] md:gap-[20px] text-[22px]">
          <IoSearch className="block md:hidden" />
          <IoMdHeart className="cursor-pointer" />
          <FaInbox className="cursor-pointer" />
          <IoMenu onClick={handleClick} className="block md:hidden text-[26px]" />
        </div>
      </div>
      <div className="hidden md:flex items-center justify-center">
        <nav className="flex gap-[20px]">
          {navItems.map((item, index) => (
            <NavLink key={index} to={"javascript:void(0)"}>
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className={`absolute top-[0px] bg-[#131218] flex flex-col gap-[10px] w-full px-[16px] h-screen transition-all duration-500 ${nav ? 'left-0' : 'left-[-160%]'}`}>
        <div onClick={handleClick} className="flex items-center justify-between">
            <a
          href="#"
          className=""
        >
          <img src={logo} alt="logo" className="w-[120px]" />
        </a>
        <IoClose onClick={handleClick} className="text-[28px]" />
        </div>
        <nav className="flex flex-col gap-[20px]">
          {navItems.map((item, index) => (
            <NavLink onClick={handleClick} key={index} to={"javascript:void(0)"}>
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default MainHeader;

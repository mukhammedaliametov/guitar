import React from "react";
import {
  FaWhatsapp,
  FaTelegram,
  FaVk,
  FaYoutube,
  FaInstagram,
  FaPhone
} from "react-icons/fa6";
import { IoMenu } from "react-icons/io5";

const TopHeader = () => {
  return (
        <div className="border-b border-[#242424] py-[7px] text-[14px]">
      <div className="max-w-[1320px] mx-auto flex items-center justify-between px-[16px] xl:px-0">
      <div className="flex items-center gap-[6px]">
        <span className="hidden md:block opacity-80 pr-[10px]">Ваш город: </span>
        <span>Самара</span>
      </div>
      <div className="hidden lg:flex items-center gap-[30px] text-[20px] opacity-80 ml-[120px]">
        <a href="">
          <FaWhatsapp />
        </a>
        <a href="">
          <FaTelegram />
        </a>
        <a href="">
          <FaVk />
        </a>
        <a href="">
          <FaYoutube />
        </a>
        <a href="">
          <FaInstagram />
        </a>
      </div>
      <div className="flex items-center gap-[10px] opacity-80">
        <FaPhone />
        <p className="flex items-center gap-[6px]"> 8 (800) 100 26 80   <span className="hidden md:block">ЕЖЕДНЕВНО  10:00-20:00</span> </p>
      </div>
    </div>
    </div>
  );
};

export default TopHeader;

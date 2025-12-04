import React from "react";
import hero_img from "../../assets/hero_bg.png";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

const HomeShowcase = () => {
  return (
    <div
      style={{ backgroundImage: `url(${hero_img})` }}
      className="w-full h-[400px] my-[20px] bg-no-repeat bg-center relative"
    >
      <div className="max-w-[1120px] mx-auto px-[16px] lg:px-0 flex items-center justify-between pt-[190px] text-[30px] md:text-[52px] opacity-90">
        <FaChevronLeft className="cursor-pointer" />
        <FaChevronRight className="cursor-pointer" />
      </div>
      <div className="max-w-[620px] mx-auto flex justify-end mt-[-130px] text-[#8F8F8F]">
        <div>
        <h1 className="text-[24px] md:text-[32px] mb-[-5px] font-semibold">Takamine</h1>
        <p>гитара</p>
        <p className="my-[20px] w-[254px]">винтажная 12-струнная GJ72CE-12BSB</p>
        <button className="py-[10px] py-[8px] px-[20px] px-[30px] bg-[#D87700BD] rounded-[6px] cursor-pointer text-white">подробнее</button>
        </div>
      </div>
    </div>
  );
};

export default HomeShowcase;

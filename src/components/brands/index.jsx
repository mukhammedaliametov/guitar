import React from "react";
import cart1 from "../../assets/cart1.png";
import cart2 from "../../assets/cart2.png";
import cart3 from "../../assets/cart3.png";
import cart4 from "../../assets/cart4.png";
import brand1 from "../../assets/brand1.svg";
import brand2 from "../../assets/brand2.svg";
import brand3 from "../../assets/brand3.svg";
import brand4 from "../../assets/brand4.svg";
import brand5 from "../../assets/brand5.svg";
import brand6 from "../../assets/brand6.svg";
import brand7 from "../../assets/brand7.svg";
import brand8 from "../../assets/brand8.svg";
import brand9 from "../../assets/brand9.svg";
import brand10 from "../../assets/brand10.svg";

const Brands = () => {
  return (
    <div>
      <div className="max-w-[1120px] mx-auto px-[16px] xl:px-0 grid grid-cols-1 md:grid-cols-2 pt-[60px]">
        <img src={cart1} className="my-[20px] w-auto" alt="cart1" />
        <img src={cart2} className="my-[20px] w-auto" alt="cart2" />
        <img src={cart3} className="my-[20px] w-auto" alt="cart3" />
        <img src={cart4} className="my-[20px] w-auto" alt="cart4" />
      </div>
      <div className="bg-[#CC7408]">
        <div className="max-w-[1120px] mx-auto px-[16px] xl:px-0 flex overflow-x-scroll xl:overflow-x-visible md:grid grid-cols-4 xl:grid-cols-5 items-center pb-[30px] pt-[180px] mt-[-140px]">
          <img src={brand1} alt="brand" className="w-[130px]" />
          <img src={brand2} alt="brand" className="w-[130px]" />
          <img src={brand3} alt="brand" className="w-[130px]" />
          <img src={brand4} alt="brand" className="w-[130px]" />
          <img src={brand5} alt="brand" className="w-[130px]" />
          <img src={brand6} alt="brand" className="w-[130px]" />
          <img src={brand7} alt="brand" className="w-[130px]" />
          <img src={brand8} alt="brand" className="w-[130px]" />
          <img src={brand9} alt="brand" className="w-[130px]" />
          <img src={brand10} alt="brand" className="w-[130px]" />
        </div>
      </div>
    </div>
  );
};

export default Brands;

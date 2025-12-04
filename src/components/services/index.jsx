import React from "react";
import services_img1 from '../../assets/services1.png';
import services_img2 from '../../assets/services2.png';
import services_img3 from '../../assets/services3.png';

const Services = () => {
  return (
    <div className="w-full bg-[#0E0E12] py-12 text-center text-white">
      <h2 className="text-xl mb-2">Услуги</h2>

      <div className="w-20 h-[2px] bg-orange-500 mx-auto mb-10"></div>

      <div className="flex justify-center gap-6 max-w-[900px] mx-auto">

        <div className="w-[260px] h-[350px] rounded-xl overflow-hidden bg-[#1A1A1D] relative">
          <img
            src={services_img1}
            className="w-full h-full object-cover opacity-80"
            alt=""
          />

          <div className="absolute bottom-4 left-0 right-0 text-center">
            <p className="text-lg font-semibold">ОБУЧЕНИЕ</p>
          </div>
        </div>

        <div className="w-[260px] h-[350px] rounded-xl overflow-hidden bg-[#1A1A1D] relative shadow-lg shadow-orange-500/20">
          <img
            src={services_img2}
            className="w-full h-full object-cover opacity-30"
            alt=""
          />

          <div className="absolute inset-0 bg-black/50"></div>

          <div className="absolute inset-0 flex items-center justify-center px-4 text-[15px] leading-[1.3]">
            В нашей гитарной мастерской мы оказываем полный спектр услуг по
            ремонту и обслуживанию музыкальных инструментов, в том числе и
            изготовление на заказ.
          </div>
          <p className="absolute bottom-4 left-0 right-0 text-center text-orange-500">
            ПОКАЗАТЬ ЕЩЕ
          </p>
        </div>
        <div className="w-[260px] h-[350px] rounded-xl overflow-hidden bg-[#1A1A1D] relative">
          <img
            src={services_img3}
            className="w-full h-full object-cover opacity-80"
            alt=""
          />

          <div className="absolute bottom-4 left-0 right-0 text-center">
            <p className="text-lg font-semibold">РЕМОНТ</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;

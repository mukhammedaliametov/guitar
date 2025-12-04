import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube, FaVk } from "react-icons/fa6";
import phone from '../../assets/phone.png'
import logo from '../../assets/logo.svg';

const Footer = () => {
  return (
    <div className="w-full bg-[#0E0E12] text-white py-14 px-6">
      <div className="max-w-[1200px] mx-auto flex justify-between items-start">
        <div className="max-w-[260px]">
          <img
            src={logo} 
            alt="Logo"
            className="w-[180px] mb-4"
          />
          <p className="text-[14px] text-gray-300 leading-[1.3]">
            Мы работаем по всей России, поэтому можем сделать онлайн-показ 
            инструментов и доставить его до вашей двери
          </p>
          <div className="mt-5 text-[14px] leading-[1.4]">
            <p className="text-gray-400">Остались вопросы?</p>
            <p className="text-[20px] mb-1 font-semibold">8 (800) 100-26-80</p>
            <p className="text-gray-300">ЕЖЕДНЕВНО 10:00 − 20:00</p>
            <p className="text-gray-300">info@guitarlavka.ru</p>
          </div>
          <div className="flex items-center gap-3 text-xl mt-6 text-gray-300">
            <FaFacebookF />
            <FaInstagram />
            <FaYoutube />
            <FaVk />
          </div>
        </div>
        <div className="hidden md:flex flex-col md:flex-row gap-16 text-[14px]">
          <div>
            <h3 className="font-semibold mb-3">КАТАЛОГ</h3>
            <p className="text-gray-300">Гитары</p>
            <p className="text-gray-300">Укулеле</p>
            <p className="text-gray-300">Аксессуары</p>
            <p className="text-gray-300">Струны</p>
          </div>
          <div>
            <h3 className="font-semibold mb-3">СЕРВИС</h3>
            <p className="text-gray-300">Оплата</p>
            <p className="text-gray-300">Гарантия</p>
            <p className="text-gray-300">Доставка</p>
          </div>
          <div>
            <h3 className="font-semibold mb-3">УСЛУГИ</h3>
            <p className="text-gray-300">Ремонт</p>
            <p className="text-gray-300">Онлайн подбор</p>
            <p className="text-gray-300">Обучение</p>
            <p className="text-gray-300">Комиссионка</p>
          </div>
        </div>
        <div>
          <img
            src={phone}
            className="w-[260px]"
            alt="Instagram phone"
          />
        </div>
      </div>
      <div className="max-w-[1200px] mx-auto mt-10 text-[13px] text-gray-400">
        © 2021 GuitarLavka — музыкальный магазин  
        <br />
        Политика конфиденциальности
      </div>
    </div>
  );
};

export default Footer;

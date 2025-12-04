import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { IoIosStar } from "react-icons/io";
import product_img from "../../assets/product.png";

const products = [
  {
    id: 1,
    title: "Enya EUC-MAD",
    image: product_img,
    price: "24 890",
    rating: 5,
    reviews: 7,
  },
  {
    id: 2,
    title: "Enya EUC-MAD",
    image: product_img,
    price: "24 890",
    rating: 5,
    reviews: 7,
  },
  {
    id: 3,
    title: "Enya EUC-MAD",
    image: product_img,
    price: "24 890",
    rating: 5,
    reviews: 7,
  },
  {
    id: 4,
    title: "Enya EUC-MAD",
    image: product_img,
    price: "24 890",
    rating: 5,
    reviews: 7,
  },
];

const PopularProducts = () => {
  return (
    <div className="w-full bg-[#0E0E12] py-10 text-center">
      <div className="inline-block pb-[7px]">
     <h2 className="text-xl mb-2">Популярные товары</h2>

      <div className="w-20 h-[2px] bg-orange-500 mx-auto mb-10"></div>
      </div>
      <div className="relative max-w-[900px] mx-auto">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/10 p-3 rounded-full text-white cursor-default">
          <FaChevronLeft size={20} />
        </div>
        <div className="flex gap-3 justify-center">
          {products.map((item) => (
            <div
              key={item.id}
              className="w-[240px] bg-[#1A1A1D] rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src={item.image}
                alt=""
                className="w-full"
              />

              <div className="p-3 text-left text-white">
                <p className="text-sm opacity-70">Укулеле</p>
                <h3 className="font-medium text-[17px]">{item.title}</h3>

                <p className="text-[15px] mt-4">₽ {item.price}</p>

                <div className="flex items-center gap-1 mt-1">
                  <span className="flex items-center">
                    {Array(item.rating)
                      .fill(0)
                      .map((_, i) => (
                        <IoIosStar key={i} className="text-yellow-400" />
                      ))}
                  </span>
                  <span className="text-xs opacity-60">
                    {item.reviews} отзывов
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/10 p-3 rounded-full text-white cursor-default">
          <FaChevronRight size={20} />
        </div>
      </div>
      <div className="flex justify-center mt-4 gap-2">
        <div className="w-3 h-1 rounded-full bg-white"></div>
        <div className="w-3 h-1 rounded-full bg-white/40"></div>
        <div className="w-3 h-1 rounded-full bg-white/40"></div>
      </div>
    </div>
  );
};

export default PopularProducts;

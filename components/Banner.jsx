'use client'
import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";

const Banner = () => {
  const { products, router } = useAppContext();

  const handleBuyNow = () => {
    const targetProduct = products.find(p => 
      p.name?.toLowerCase().includes('xbox') || 
      p.name?.toLowerCase().includes('controller') ||
      p._id === '6a6c762d6872d67f11b7876d'
    );

    if (targetProduct) {
      router.push(`/product/${targetProduct._id}`);
    } else {
      router.push('/product/6a6c762d6872d67f11b7876d');
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between md:pl-20 py-14 md:py-0 bg-[#E6E9F2] my-16 rounded-xl overflow-hidden">
      <Image
        className="max-w-56 h-auto"
        src={assets.jbl_soundbox_image}
        alt="jbl_soundbox_image"
        width={224}
        height={224}
        loading="lazy"
      />
      <div className="flex flex-col items-center justify-center text-center space-y-2 px-4 md:px-0">
        <h2 className="text-2xl md:text-3xl font-semibold max-w-[290px]">
          Level Up Your Gaming Experience
        </h2>
        <p className="max-w-[343px] font-medium text-gray-800/60">
          From immersive sound to precise controls—everything you need to win
        </p>
        <button 
          onClick={handleBuyNow} 
          className="group flex items-center justify-center gap-1 px-12 py-2.5 bg-orange-600 hover:bg-orange-700 transition rounded text-white cursor-pointer"
        >
          Buy now
          <Image className="group-hover:translate-x-1 transition" src={assets.arrow_icon_white} alt="arrow_icon_white" width={16} height={16} />
        </button>
      </div>
      <Image
        onClick={handleBuyNow}
        className="hidden md:block max-w-80 h-auto cursor-pointer"
        src={assets.md_controller_image}
        alt="md_controller_image"
        width={320}
        height={320}
        loading="lazy"
      />
      <Image
        onClick={handleBuyNow}
        className="md:hidden h-auto cursor-pointer"
        src={assets.sm_controller_image}
        alt="sm_controller_image"
        width={256}
        height={256}
        loading="lazy"
      />
    </div>
  );
};

export default Banner;
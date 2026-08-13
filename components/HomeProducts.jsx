import React from "react";
import ProductCard from "./ProductCard";
import { useAppContext } from "@/context/AppContext";

const HomeProducts = () => {
  const { products, isLoadingProducts } = useAppContext()

  return (
    <div className="flex flex-col items-center pt-14">
      <p className="text-2xl font-medium text-left w-full">All Products</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 items-start gap-6 mt-6 pb-14 w-full">
        {isLoadingProducts
          ? Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-2 max-w-[200px] w-full animate-pulse">
                <div className="bg-gray-200 rounded-lg w-full h-52" />
                <div className="bg-gray-200 h-4 rounded w-3/4" />
                <div className="bg-gray-200 h-3 rounded w-full" />
                <div className="bg-gray-200 h-4 rounded w-1/2" />
              </div>
            ))
          : products.map((product, index) => (
              <ProductCard key={product._id || index} product={product} />
            ))
        }
      </div>
    </div>
  );
};

export default HomeProducts;


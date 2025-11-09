import React, { useState } from "react";
import type { FabricType } from "../types/type";
import FabricItem from "./FabricItem";
import { ShoppingCartIcon } from "@heroicons/react/16/solid";
interface FabricListProps {
  items: FabricType[];
}

const FabricList = ({ items }: FabricListProps) => {
  const [cart, setCart] = useState(0);
  function handleAddToCart(id: number) {
    console.log("btn click", id);
    setCart((prev) => prev + 1);
  }
  return (
    <div className="flex justify-center">
      <div className="relative inline-block ml-5">
        <span className="absolute -top-2 -right-2 bg-red-800 text-white text-xs w-7 h-7 flex items-center justify-center rounded-full ">
          <ShoppingCartIcon className="w-4 h-4" />
          {cart}
        </span>
      </div>

      {items.map((item) => (
        <FabricItem item={item} onAddCart={() => handleAddToCart(item.id)} />
      ))}
    </div>
  );
};

export default FabricList;

import React from "react";
import type { FabricType } from "../types/type";
interface FabricItemProps {
  item: FabricType;
  onAddCart: (id: number) => void;
}

const FabricItem = ({ item, onAddCart }: FabricItemProps) => {
  return (
    <div>
    
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-transform hover:scale-105 overflow-hidden max-w-[280px] m-3 ml-3">
        <img src={item.img} alt="img" className="bg-red-300 object-cover"/>
      </div>
      <div className="flex flex-col ml-2">
        <p >{item.title}</p>
        <span className="font-bold">PKR {item.price}</span>
      </div>

      <ul className="gap-2">
        <li className="rounded-2xl gap-2 ">{item.size}</li>
        
      </ul>
      <button onClick={()=>onAddCart(item.id)} className="bg-red-800 rounded-2xl ml-2 p-4">Add To Bag</button>
    </div>
  );
};

export default FabricItem;

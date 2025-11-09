import React from "react";
import ClothComponent from "./ClothComponent";
import type { FabricType } from "../types/type";
interface ClothCollectionProps {
    products : FabricType[]
}

const ClothCollection = ({ products }:ClothCollectionProps) => {
  return (
    <div className="flex">
      {products.map((n) => (
        <ClothComponent item={n} key={n.id} />
      ))}
    </div>
  );
};

export default ClothCollection;
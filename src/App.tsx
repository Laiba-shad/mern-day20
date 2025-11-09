import { useState, useEffect } from "react";
import "./App.css";
import ClothCollection from "./components/ClothCollection";

function App() {
  const [products, setProducts] = useState([]);

  // for fabric files

  // useEffect(() => {
  //   async function fetchDress() {
  //     const response = await fetch("/fabric.json");
  //     const data: FabricType[] = await response.json();
  //     setProduct(data);
  //   }
  //   fetchDress();
  // }, []);
  //with promise
  function getProducts() {
    fetch("./fabric.json")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      });
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      {/* <FabricList items={product} /> */}

      <h1>Fabric Store</h1>
      <ClothCollection products={products} />
    </div>
  );
}

export default App;

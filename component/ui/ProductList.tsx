import React from "react";
import ProductCard from "./ProductCard";
const ProductList = () => {
  const pizzaimages = [
    {
      name: "pizza1",
      image: "/images/pizza.png",
      price: 10,
    },
    {
      name: "pizza2",
      image: "/images/pizza.png",
      price: 10,
    },
    {
      name: "pizza3",
      image: "/images/pizza.png",
      price: 15,
    },
    {
      name: "pizza4",
      image: "/images/pizza.png",
      price: 30,
    },
    {
      name: "pizza5",
      image: "/images/pizza.png",
      price: 10,
    },
    {
      name: "pizza6",
      image: "/images/pizza.png",
      price: 20,
    },
  ];
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 my-5 ">
        {pizzaimages.map((pizzaimage) => (
          <ProductCard  key={pizzaimage.name} {...pizzaimage}   />
        ))}
      </div>
    </div>
  );
};

export default ProductList;

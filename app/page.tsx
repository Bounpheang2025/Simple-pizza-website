"use client";
import Countdown from "@/component/ui/Countdown";
import ProductList from "@/component/ui/ProductList";
import { clear } from "console";
import React, { useEffect, useState } from "react";

const page = () => {
  const product = ["pizza1", "pizza2", "pizza3", "pizza4", "pizza5", "pizza6"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % product.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <section id="Home" className="h-screen ">
        <div className="text-center text-2xl md:text-4xl font-bold">
          <h1>
            Welcome to <span className="text-orange-500"> 🍕Piz</span>za shop
          </h1>
          <p>Our Signature Dish</p>
        </div>

        <ProductList />
        <h1 className="text-4xl text-center bg-orange-500 text-white  rounded-full mt-5 p-5">
          {product[index]}
        </h1>
      </section>
      <section id="Product" className="  h-screen pt-25 text-center font-bold text-amber-700">
       <h1 className="text-4xl">Promotion</h1>
       <p>Pizza 1 and Pizza 2 is on Promotion </p>
       {/* <Countdown/> */}
      </section>
    </div>
  );
};

export default page;

import React from "react";
import Image from "next/image";
type pizzaData = {
  name: string;
  image: string;
  price: number;
};
const productcard = ({ name, image, price }: pizzaData) => {
  return (
    <div className="bg-white bg-center  rounded-2xl hover:shadow-2xl cursor-pointer transition-all duration-300  flex flex-col items-center  ">
      <Image src={image} alt={name} width={200} height={200} className="" />

      <div >
        <h2>{name}</h2>
        <p>${price}</p>
      </div>
    </div>
  );
};

export default productcard;
 
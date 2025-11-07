import React from "react";
import img1 from "../assets/img/drink/drink1.jpg";
import img2 from "../assets/img/drink/drink2.jpg";
import img3 from "../assets/img/drink/drink3.jpg";
import img4 from "../assets/img/drink/drink4.jpg";
import img5 from "../assets/img/drink/drink5.jpg";
import img6 from "../assets/img/drink/drink6.jpg";
import DishesCard from "../layouts/DishesCard";

const Drinks = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center lg:px-32 px-5">
      <h1 className="text-4xl font-bold text-center pt-24 pb-10">
        Minuman
      </h1>
      <div className="flex flex-wrap gap-8 justify-center">
        <DishesCard img={img1} title="Latte" price="Rp 8.000" />
        <DishesCard img={img2} title="Es Teh" price="Rp 3.000" />
        <DishesCard img={img3} title="Matcha" price="Rp 8.000" />
        <DishesCard img={img4} title="Lemon Tea" price="Rp 5.000" />
        <DishesCard img={img5} title="Lyche Tea" price="Rp 7.000" />
        <DishesCard img={img6} title="Smoothies" price="Rp 10.000" />
      </div>
    </div>
  );
};

export default Drinks;
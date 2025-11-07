import React from "react";
import img1 from "../assets/img//food/img1.jpg";
import img2 from "../assets/img/food/img2.jpg";
import img3 from "../assets/img/food/img3.jpg";
import img4 from "../assets/img/food/img4.jpg";
import img5 from "../assets/img/food/img5.jpg";
import img6 from "../assets/img/food/img6.jpg";
import DishesCard from "../layouts/DishesCard";

const Dishes = () => {
  return (
    <div className=" min-h-screen flex flex-col justify-center items-center lg:px-32 px-5">
      <h1 className=" text-4xl font-bold text-center pt-24 pb-10">
        Makanan
      </h1>

      <div className=" flex flex-wrap gap-8 justify-center">
        <DishesCard img={img1} title="Ayam Geprek" price="Rp 10.000" />
        <DishesCard img={img2} title="Rice Bowl" price="Rp 10.000" />
        <DishesCard img={img3} title="Mie Ayam" price="Rp 7.000" />
        <DishesCard img={img4} title="Soto" price="Rp 5.000" />
        <DishesCard img={img5} title="Chicken Katsu" price="Rp 15.000" />
        <DishesCard img={img6} title="Nasi Goreng" price="Rp 8.000" />
      </div>
    </div>
  );
};

export default Dishes;

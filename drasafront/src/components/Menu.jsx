import React from "react";
import DishesCard from "../layouts/DishesCard";
import menu1 from "../assets/img/Snack/snack1.jpg";
import menu2 from "../assets/img/Food/img1.jpg";
import menu3 from "../assets/img/drink/drink3.jpg";

const Menu = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center lg:px-32 px-5" id="rekomend">
      <h1 className=" text-4xl font-bold text-center lg:pt-8 pt-24 pb-10">
       Recommendation Menu
      </h1>

      <div className=" flex flex-wrap gap-8 justify-center">
        <DishesCard img={menu1} title="Risol Mayo" price="Rp 3.000" />
        <DishesCard img={menu2} title="Ayam Geprek" price="Rp 10.000" />
        <DishesCard img={menu3} title="Matcha" price="Rp 8.000" />
      </div>
    </div>
  );
};

export default Menu;

import React from "react";
import img1 from "../assets/img/snack/snack1.jpg";
import img2 from "../assets/img/Snack/snack2.jpg";
import img3 from "../assets/img/Snack/snack3.jpg";
import img4 from "../assets/img/Snack/snack4.jpg";
import img5 from "../assets/img/Snack/snack5.jpg";
import img6 from "../assets/img/Snack/snack6.jpg";
import DishesCard from "../layouts/DishesCard";

const Snacks = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center lg:px-32 px-5">
      <h1 className="text-4xl font-bold text-center pt-24 pb-10">
        Snack
      </h1>
      <div className="flex flex-wrap gap-8 justify-center">
        <DishesCard img={img1} title="Risol Mayo" price="Rp 3.000" />
        <DishesCard img={img2} title="Dimsum" price="Rp 2.500" />
        <DishesCard img={img3} title="Donat" price="Rp 3.000" />
        <DishesCard img={img4} title="Pizza" price="Rp 4.000" />
        <DishesCard img={img5} title="Kue Sus" price="Rp 3.000" />
        <DishesCard img={img6} title="Brownies" price="Rp 5.000" />
      </div>
    </div>
  );
};

export default Snacks;
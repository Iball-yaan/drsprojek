import React from "react";
import img from "../assets/img/logo.png";
import Button from "../layouts/Button";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row justify-center items-center lg:px-32 px-5 " id="about">
   <img src={img} alt="img" style={{ width: "500px", height: "500px" }} className="rounded-full object-contain" />

      <div className=" space-y-4 ">
        <h1 className=" font-bold text-4xl text-center md:text-start">
          Philosophy
        </h1>
        <p>
        Warna dasar hijau mengambil dari Coffee Eatery dan dapat sebagian warna dari Logo SMKN Tengaran yang berarti tempat yang memberi makna menyajikan kopi dan keseimbangan yang harmoni, hidangan (produk) lezat pertumbuhan, ketenangan (damai) dengan fokus pada kualitas dan keindahan alam sekolah yang asri dan kreatifitas kuliner
        </p>
        <p>
         Biji Gandum Melambangkan pertumbuhan, kemakmuran, dan mewakili kualitas serta keaslian produk alami dan sehat. Warna emas pada huruf "R" dan biji gandum mencerminkan kualitas premium
        </p>
      </div>
    </div>
  );
};

export default About;

import React from "react";
import Button from "../layouts/Button";


const Home = () => {
  return (
    <div className=" min-h-screen flex flex-row justify-between items-center lg:px-32 px-5 bg-[url('./assets/img/welkom.jpg')] bg-cover bg-no-repeat " id="home">
      <div className=" w-full lg:w-2/3 space-y-5">
        <h1 className=" text-backgroundColor font-bold text-6xl">
          Welcome to D'Rasa
        </h1>
        <p className=" text-backgroundColor">
          Kantin D'Rasa Menyajikan Hidangan Sehat, Lezat, dan Harga Terjangkau untuk Mendukung Siswa Setiap Hari. Semua Makanan disiapkan dengan hati-hati untuk menjaga kebersihan, keamanan, dan kualitas. Staf kantin mengikuti standar kebersihan dan menggunakan bahan-bahan segar untuk memastikan setiap hidangan yang disajikan lezat dan sehat.
        </p>
      </div>
    </div>
  );
};

export default Home;

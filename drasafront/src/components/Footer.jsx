import React from "react";
import { BsFacebook } from "react-icons/bs";
import { RiTwitterXFill } from "react-icons/ri";
import { BsInstagram } from "react-icons/bs";

const Footer = () => {
  return (
    <div className=" bg-black text-white rounded-t-3xl mt-8 md:mt-0">
      <div className="flex flex-col md:flex-row justify-between p-8 md:px-32 px-5">
        <div className=" w-full md:w-1/4">
          <h1 className=" font-bold text-xl pb-4">D'Rasa</h1>
          <p className=" text-sm">
           Buat akun anda hari ini, jelajahi menu, dan temukan cara yang lebih baik untuk menikmati makanan di sekolah
          </p>
        </div>
        <div>
          <h1 className="  font-bold text-xl pb-4 pt-5 md:pt-0">Links</h1>
          <nav className=" flex flex-col gap-2">
            <a
              className=" hover:text-[#cc9c4a] transition-all cursor-pointer"
              href="/"
            >
              Menu
            </a>
            <a
              className=" hover:text-[#cc9c4a] transition-all cursor-pointer"
              href="/"
            >
              About
            </a>
            <a
              className=" hover:text-[#cc9c4a] transition-all cursor-pointer"
              href="/"
            >
              Recommends
            </a>
            <a
              className=" hover:text-[#cc9c4a] transition-all cursor-pointer"
              href="/"
            >
              Reviews
            </a>
          </nav>
        </div>
        <div>
          <h1 className=" font-bold text-xl pb-4 pt-5 md:pt-0">Menu</h1>
          <nav className=" flex flex-col gap-2">
            <a
              className=" hover:text-[#cc9c4a] transition-all cursor-pointer"
              href="/"
            >
              Menu Kami
            </a>
            <a
              className=" hover:text-[#cc9c4a] transition-all cursor-pointer"
              href="/"
            >
              Recommendation Menu
            </a>
          </nav>
        </div>
        <div>
          <h1 className=" font-bold text-xl pb-4 pt-5 md:pt-0">Hubungi Kami</h1>
          <nav className=" flex flex-col gap-2">
            <a
              className=" hover:text-[#cc9c4a] transition-all cursor-pointer"
              href="/"
            >
              D'Rasa@email.com
            </a>
            <a
              className=" hover:text-[#cc9c4a] transition-all cursor-pointer"
              href="/"
            >
              +62 9537 0189 491
            </a>
            <a
              className=" hover:text-[#cc9c4a] transition-all cursor-pointer"
              href="/"
            >
              Sosial media
            </a>
          </nav>
        </div>
      </div>
      <div>
        <p>
          <p className=" text-center py-4">
            @copyright developed by
            <span className=" text-[#cc9c4a]"> rpl 4</span> |
            All rights reserved
          </p>
        </p>
      </div>
    </div>
  );
};

export default Footer;

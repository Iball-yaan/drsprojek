import React, { useState } from "react";
import Button from "../layouts/Button";
import { BsStarFill, BsStarHalf } from "react-icons/bs";
const STORAGE_KEY = "cart";

const DishesCard = (props) => {
  const [showToast, setShowToast] = useState(false);

  const addToCart = () => {
    // Ambil cart lama dari localStorage
    const raw = localStorage.getItem(STORAGE_KEY);
    let cart = raw ? JSON.parse(raw) : [];
    // Cek apakah produk sudah ada di cart
    const idx = cart.findIndex((item) => item.title === props.title);
    if (idx !== -1) {
      // Jika sudah ada, tambah qty
      cart[idx].qty += 1;
    } else {
      // Jika belum ada, tambah produk baru
      cart.push({
        id: props.title.toLowerCase().replace(/\s+/g, "-"),
        name: props.title,
        price: Number(props.price.replace(/[^\d]/g, "")),
        qty: 1,
        thumbnail: props.img,
      });
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    // Tampilkan toast
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000); // Toast hilang otomatis
  };

  return (
    <div
      className="w-full lg:w-1/4 p-5 shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] rounded-lg relative"
      data-aos="fade-up"
      data-aos-duration="800"
    >
      {/* Toast */}
      {showToast && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-50 bg-[#3e6d49] text-white px-6 py-3 rounded-lg shadow-lg border border-white flex items-center gap-2 transition-all">
          <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M5 13l4 4L19 7" />
          </svg>
          <span>
            <b>{props.title}</b> berhasil ditambahkan ke keranjang!
          </span>
        </div>
      )}
      <img
        className="rounded-xl w-64 h-32 object-cover mx-auto"
        src={props.img}
        alt="img"
      />
      <div className="space-y-4">
        <h3 className="font-semibold text-center text-xl pt-6">{props.title}</h3>
        <div className="flex flex-row justify-center">
          <BsStarFill className="text-brightColor" />
          <BsStarFill className="text-brightColor" />
          <BsStarFill className="text-brightColor" />
          <BsStarFill className="text-brightColor" />
          <BsStarHalf className="text-brightColor" />
        </div>
        <div className="flex flex-row items-center justify-center gap-4">
          <h3 className="font-semibold text-lg">{props.price}</h3>
          <Button title="Buy Now" onClick={addToCart} />
        </div>
      </div>
    </div>
  );
};

export default DishesCard;

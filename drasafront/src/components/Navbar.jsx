import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { BiRestaurant } from "react-icons/bi";
import Button from "../layouts/LogButton";
import { AiOutlineMenuUnfold } from "react-icons/ai";
import { BiChevronDown } from "react-icons/bi";
import { AiOutlineClose } from "react-icons/ai";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const [navBg, setNavBg] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    // Hanya di halaman utama ("/") navbar bisa transparan
    if (location.pathname === "/") {
      const handleScroll = () => {
        if (window.scrollY > 10) {
          setNavBg(true);
        } else {
          setNavBg(false);
        }
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      // Di halaman lain, selalu hijau
      setNavBg(true);
    }
  }, [location.pathname]);

  useEffect(() => {
    // Fungsi untuk update jumlah barang di keranjang
    const updateCartCount = () => {
      const raw = localStorage.getItem("cart");
      if (raw) {
        const items = JSON.parse(raw);
        const total = items.reduce((sum, item) => sum + (item.qty || 0), 0);
        setCartCount(total);
      } else {
        setCartCount(0);
      }
    };

    updateCartCount();

    // Listener untuk perubahan storage dari halaman lain
    window.addEventListener("storage", updateCartCount);

    // Optional: polling setiap detik jika ingin real-time
    const interval = setInterval(updateCartCount, 1000);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      clearInterval(interval);
    };
  }, []);

  const handleChange = () => {
    setMenu(!menu);
  };

  const closeMenu = () => {
    setMenu(false);
  };

  const scrollToSection = (sectionId) => {
    if (location.pathname === "/") {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = `/#${sectionId}`;
    }
    setMenu(false);
  };

  const handleHomeClick = () => scrollToSection("home");
  const handleAboutClick = () => scrollToSection("about");
  const handleRecomendClick = () => scrollToSection("rekomend");
  const handleReviewClick = () => scrollToSection("review");

  return (
    <div className="fixed w-full z-50">
      <div>
        <div className={`flex flex-row justify-between p-5 md:px-32 px-5 shadow-[0_3px_10px_rgb(0,0,0,0.2)] text-white transition-colors duration-300 ${navBg ? "bg-[#3e6d49]" : "bg-transparent"}`}>
          <div className="flex flex-row items-center cursor-pointer">
            <span>{/* <BiRestaurant size={32} /> */}</span>
            <h1 className="text-xl font-bold">D'Rasa</h1>
          </div>

          <nav className="hidden md:flex flex-row items-center text-lg font-medium gap-8">
            <span className="hover:text-[#cc9c4a] transition-all cursor-pointer" onClick={handleHomeClick}>
              Home
            </span>

            <div className="relative group">
              <div className="flex items-center gap-1">
                <Link to="dishes" spy={true} smooth={true} duration={500} className="hover:text-[#cc9c4a] transition-all cursor-pointer">
                  Dishes
                </Link>

                <BiChevronDown className="cursor-pointer" size={25} />
              </div>

              <ul className="absolute hidden space-y-2 group-hover:block bg-white border border-gray-300 rounded-lg p-5">
                <li>
                  <RouterLink to="/dishes" className="text-gray-800 hover:text-[#cc9c4a] transition-all cursor-pointer">
                    Foods
                  </RouterLink>
                </li>
                <li>
                  <RouterLink to="/drinks" className="text-gray-800 hover:text-[#cc9c4a] transition-all cursor-pointer">
                    Drinks
                  </RouterLink>
                </li>
                <li>
                  <RouterLink to="/snacks" className="text-gray-800 hover:text-[#cc9c4a] transition-all cursor-pointer">
                    Snacks
                  </RouterLink>
                </li>
              </ul>
            </div>

            <span className="hover:text-[#cc9c4a] transition-all cursor-pointer" onClick={handleAboutClick}>
              About
            </span>
            <span className="hover:text-[#cc9c4a] transition-all cursor-pointer" onClick={handleRecomendClick}>
              Recomend
            </span>
            <span className="hover:text-[#cc9c4a] transition-all cursor-pointer" onClick={handleReviewClick}>
              Reviews
            </span>
            <RouterLink to="/orders" spy={true} smooth={true} duration={500} className="hover:text-[#cc9c4a] transition-all cursor-pointer">
              Orders
            </RouterLink>
            <RouterLink to="/cart" className="relative">
              <FiShoppingCart size={24} className="cursor-pointer hover:text-[#cc9c4a] transition-all" />
              {cartCount > 0 && <span className="absolute -top-2 -right-3 bg-[#3e6d49] text-white text-xs font-bold px-2 py-0.5 rounded-full border border-white">{cartCount}</span>}
            </RouterLink>
            <Button title="Login" />
          </nav>

          <div className="md:hidden flex items-center">{menu ? <AiOutlineClose size={25} onClick={handleChange} /> : <AiOutlineMenuUnfold size={25} onClick={handleChange} />}</div>
        </div>
        <div
          className={` ${menu ? "translate-x-0" : "-translate-x-full"} lg:hidden flex flex-col absolute bg-black text-white left-0 top-20 font-semibold text-2xl text-center pt-8 pb-4 gap-8 w-full h-fit transition-transform duration-300`}
        >
          <span className="hover:text-[#cc9c4a] transition-all cursor-pointer" onClick={handleHomeClick}>
            Home
          </span>
          <RouterLink to="/dishes" className="hover:text-[#cc9c4a] transition-all cursor-pointer" onClick={closeMenu}>
            Dishes
          </RouterLink>
          <span className="hover:text-[#cc9c4a] transition-all cursor-pointer" onClick={handleAboutClick}>
            About
          </span>
          <span className="hover:text-[#cc9c4a] transition-all cursor-pointer" onClick={handleRecomendClick}>
            Recomend
          </span>
          <span className="hover:text-[#cc9c4a] transition-all cursor-pointer" onClick={handleReviewClick}>
            Reviews
          </span>
          <RouterLink to="/orders" className="hover:text-[#cc9c4a] transition-all cursor-pointer" onClick={closeMenu}>
            Orders
          </RouterLink>
          <RouterLink to="/cart" className="relative flex justify-center items-center" onClick={closeMenu}>
            <FiShoppingCart size={28} className="cursor-pointer hover:text-[#cc9c4a] transition-all" />
            {cartCount > 0 && <span className="absolute -top-2 right-13 bg-[#3e6d49] text-white text-xs font-bold px-2 py-0.5 rounded-full border border-white">{cartCount}</span>}
          </RouterLink>
          <Button title="login" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

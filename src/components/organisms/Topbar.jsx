import React from "react";
import "../../index.css";

import Logo from "../../assets/images/sneakers logo.png";
import TopbarButton from "../atoms/TopbarButton";
import ShoppingCart from "../atoms/ShoppingCart";
import pfp from "../../assets/images/ProfilePic.png";

function Topbar({ cartItems }) {
  return (
    <div className="flex flex-row items-center justify-between w-full px-6 pb-4 border-b border-gray-200">
      <div className="flex flex-row items-center gap-8">
        <img src={Logo} alt="Logo" />
        <TopbarButton text="Collections" />
        <TopbarButton text="Men" />
        <TopbarButton text="Women" />
        <TopbarButton text="About" />
        <TopbarButton text="Contact" />
      </div>

      <div className="flex flex-row items-center gap-4">
        <ShoppingCart cartItems={cartItems} />
        <img
          src={pfp}
          alt="Profile Picture"
          className="w-10 h-10 rounded-full hover:ring-2 hover:ring-orange-400 cursor-pointer"
        />
      </div>
    </div>
  );
}

export default Topbar;

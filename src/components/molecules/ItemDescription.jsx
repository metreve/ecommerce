import React, { useState } from "react";
import "../../index.css";
import CartIcon from "../../assets/images/ShoppingCart.svg?react";

function ItemDescription({ addToCart }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => (c > 0 ? c - 1 : 0));

  const handleAddToCart = () => {
    if (count > 0) {
      addToCart(count);
      setCount(0);
    }
  };

  return (
    <div className="w-[30%] h-[40%] flex flex-col gap-[10px]">
      <p className="font-[Kumbh] text-[rgba(255,126,27,1)] font-bold">
        SNEAKER COMPANY
      </p>

      <h1 className="font-[Kumbh] text-[44px] font-bold">
        Fall Limited Edition Sneakers
      </h1>

      <p className="font-[Kumbh] text-[16px] text-[rgba(0,0,0,0.5)]">
        These low-profile sneakers are your perfect casual wear companion.
        Featuring a durable rubber outer sole, they'll withstand everything the
        weather can offer.
      </p>

      <div className="flex flex-row gap-2 items-center">
        <p className="font-[Kumbh] text-[28px] font-bold">$125.00</p>
        <div className="h-[60%] w-[60px] bg-[rgba(255,238,226,1)] rounded-[8px] flex justify-center items-center">
          <p className="font-[Kumbh] text-[20px] font-bold text-[rgba(255,126,27,1)]">
            50%
          </p>
        </div>
      </div>

      <p className="font-[Kumbh] text-[16px] text-[rgba(0,0,0,0.5)] line-through font-bold">
        $250.00
      </p>

      <div className="flex flex-row gap-4 mt-4">
        <div className="flex flex-row items-center justify-between bg-gray-100 rounded-xl px-4 py-3 w-[35%]">
          <button
            onClick={decrement}
            className="text-orange-400 font-bold text-xl cursor-pointer"
          >
            −
          </button>
          <p className="font-[Kumbh] font-bold">{count}</p>
          <button
            onClick={increment}
            className="text-orange-400 font-bold text-xl cursor-pointer"
          >
            +
          </button>
        </div>

        <button
          onClick={handleAddToCart}
          className="flex flex-row items-center justify-center gap-3 bg-orange-400 hover:bg-orange-300 text-white font-[Kumbh] font-bold rounded-xl px-6 py-3 w-[65%] cursor-pointer"
        >
          <CartIcon className="text-white w-5 h-5" />
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default ItemDescription;

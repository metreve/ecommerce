import React, { useState } from "react";
import "../../index.css";
import CartIcon from "../../assets/images/ShoppingCart.svg?react";
import sneakerThumb from "../../assets/images/Picture1.png";
import TrashIcon from "../../assets/images/Trash.svg?react";

function ShoppingCart({ cartItems }) {
  const [open, setOpen] = useState(false);
  const totalCount = cartItems.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="relative">
      <div className="relative cursor-pointer" onClick={() => setOpen(!open)}>
        <CartIcon className="text-[#69707D] hover:text-[rgba(29,32,38,1)]" />
        {totalCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-orange-400 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
            {totalCount}
          </span>
        )}
      </div>

      {open && (
        <div className="absolute right-0 top-10 w-80 bg-white rounded-lg shadow-xl z-50">
          <div className="p-4 border-b border-gray-200">
            <p className="font-[Kumbh] text-[rgba(29,32,38,1)] font-bold">
              Cart
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="p-8 flex items-center justify-center">
              <p className="font-[Kumbh] text-gray-400">Your cart is empty.</p>
            </div>
          ) : (
            <div className="p-4 flex flex-col gap-4">
              {cartItems.map((item, i) => (
                <div
                  key={i}
                  className="flex flex-row items-center justify-between"
                >
                  <img
                    src={sneakerThumb}
                    alt={item.name}
                    className="w-12 h-12 rounded-md object-cover"
                  />
                  <div className="flex flex-col">
                    <p className="font-[Kumbh] text-gray-500 text-sm">
                      {item.name}
                    </p>
                    <p className="font-[Kumbh] text-sm text-[rgba(105,112,125,1)] font-light">
                      ${item.price}.00 x {item.count}
                      {"   "}
                      <span className="font-bold text-black">
                        ${item.price * item.count}.00
                      </span>
                    </p>
                  </div>
                  <span className="text-gray-400 cursor-pointer hover:text-red-400">
                    <TrashIcon className="w-4 h-4" />
                  </span>
                </div>
              ))}

              <button className="w-full bg-orange-400 hover:bg-orange-300 text-white font-[Kumbh] font-bold py-3 rounded-xl">
                Checkout
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ShoppingCart;

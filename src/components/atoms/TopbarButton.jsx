import React from "react";
import "../../index.css";

function TopbarButtons({ text }) {
  return (
    <p className="text-sm font-[Kumbh] text-gray-500 hover:text-[rgba(29,32,38,1)] cursor-pointer border-b-2 border-transparent hover:border-orange-400 pb-[22px] -mb-[22px] mt-[22px] pt-8">
      {text}
    </p>
  );
}

export default TopbarButtons;

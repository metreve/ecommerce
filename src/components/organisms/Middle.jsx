import React from "react";
import "../../index.css";
import Gallery from "../molecules/Gallery";
import ItemDescription from "../molecules/ItemDescription";

function Middle({ addToCart }) {
  return (
    <div className="flex flex-row items-center justify-evenly gap-30px">
      <Gallery />
      <ItemDescription addToCart={addToCart} />
    </div>
  );
}

export default Middle;

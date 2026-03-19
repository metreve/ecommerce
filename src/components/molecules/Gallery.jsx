import React, { useState } from "react";
import "../../index.css";

import largeImage from "../../assets/images/Picture1.png";
import Preview2 from "../../assets/images/Preview2.png";
import Preview3 from "../../assets/images/Preview3.png";
import Preview4 from "../../assets/images/Preview4.png";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(largeImage);
  const previews = [largeImage, Preview2, Preview3, Preview4];

  return (
    <div className="flex flex-col gap-4">
      <img
        src={selectedImage}
        alt="Large Image"
        className="rounded-2xl object-cover h-[445px] w-[445px]"
      />
      <div className="flex flex-row justify-between">
        {previews.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Preview ${i + 1}`}
            onClick={() => setSelectedImage(img)}
            className={`h-[88px] w-[88px] rounded-xl cursor-pointer border-3 ${
              selectedImage === img
                ? "border-orange-400 opacity-30"
                : "border-transparent hover:border-orange-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default Gallery;

import React, { useState } from "react";

const GalleryImage = ({ image }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="shrink-0 w-[calc(33.333%-1.84rem)] pt-14  mb-6 mx-4   relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
        relative rounded-2xl overflow-hidden 
        transition-all duration-500 ease-out
        ${
          isHovered
            ? "scale-110 -translate-y-4 -rotate-2"
            : "scale-100 translate-y-0 rotate-0"
        }
      `}
        style={{
          filter: isHovered
            ? "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))"
            : "drop-shadow(0 0 0 rgba(0, 0, 0, 0))",
        }}
      >
        <img
          src={image.src}
          alt={image.alt}
          className={`
            w-full h-44 object-cover 
            transition-all duration-500
            ${
              isHovered
                ? "grayscale-0 brightness-110"
                : "grayscale brightness-75"
            }
          `}
        />

        {/* Overlay gradient on hover */}
        <div
          className={`
          absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent
          transition-opacity duration-500
          ${isHovered ? "opacity-100" : "opacity-0"}
        `}
        ></div>
      </div>
    </div>
  );
};

export default GalleryImage;

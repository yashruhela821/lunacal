import React, { useState } from "react";
import GalleryImage from "./GalleryImage";

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [images, setImages] = useState([
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1496096265110-f83ad7f96608?w=400&h=300&fit=crop",
      alt: "Image 1",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=300&fit=crop",
      alt: "Image 2",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&h=300&fit=crop",
      alt: "Image 3",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&h=300&fit=crop",
      alt: "Image 3",
    },
  ]);

  const handleAddImage = () => {
    const newImage = {
      id: images.length + 1,
      src: `https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&h=300&fit=crop`,
      alt: `Image ${images.length + 1}`,
    };
    setImages([...images, newImage]);
  };

  const handleNext = () => {
    if (currentIndex < images.length - 3) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="bg-[#2a2a2a] relative rounded-3xl shadow-lg">
      <button className="w-8 h-8 absolute top-7 left-2 rounded-full bg-[#1f1f1f] flex items-center justify-center hover:bg-[#3a3a3a] transition-colors">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#9ca3af"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      </button>
      <button className="w-8 h-8 absolute top-1/2 left-1 rounded-full bg-[#1f1f1f] flex items-center justify-center hover:bg-[#3a3a3a] transition-colors">
        <svg
          width="16"
          height="18"
          viewBox="0 0 18 24"
          fill="#6B7280"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left column */}
          <rect x="1" y="1" width="6" height="6" rx="1.5" />
          <rect x="1" y="9" width="6" height="6" rx="1.5" />
          <rect x="1" y="17" width="6" height="6" rx="1.5" />

          {/* Right column */}
          <rect x="9" y="1" width="6" height="6" rx="1.5" />
          <rect x="9" y="9" width="6" height="6" rx="1.5" />
          <rect x="9" y="17" width="6" height="6" rx="1.5" />
        </svg>
      </button>
      <div className="flex relative items-center justify-between ">
        <div className="flex items-center gap-3">
          <h2 className="text-white text-lg mt-6  mx-12 font-semibold bg-black px-6 py-2.5 rounded-2xl">
            Gallery
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAddImage}
            className="relative bg-[#363C43] text-white  px-4 py-2 mt-4 mx-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 hover:shadow-xl active:scale-95"
            style={{
              boxShadow:
                "inset 0 2px 4px rgba(255,255,255,0.1), inset 0 -2px 4px rgba(0,0,0,0.5), 0 4px 8px rgba(0,0,0,0.3)",
            }}
          >
            <span className="text-xl font-light">+</span>
            <span className="tracking-wide">ADD IMAGE</span>
          </button>

          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="w-10 h-10 rounded-full ml-2 bg-[#1f1f1f] mt-4  flex items-center justify-center hover:bg-[#3a3a3a] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex >= images.length - 3}
            className="w-10 h-10 rounded-full mr-10 mt-4 bg-[#1f1f1f]  flex items-center justify-center hover:bg-[#3a3a3a] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div
          className="flex  transition-transform duration-500 px-6 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / 3 + 1.33)}%)`,
          }}
        >
          {images.map((image) => (
            <GalleryImage key={image.id} image={image} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;

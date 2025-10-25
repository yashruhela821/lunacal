import React, { useState } from "react";
import TabNavigation from "./TabNavigation";
import AboutMe from "./AboutMe";
import Gallery from "./Gallery";

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("About Me");

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      <div className="container mx-auto px-4 py-1 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left side - Empty but responsive */}
          <div className="hidden lg:block"></div>

          {/* Right side - Widgets */}
          <div className="space-y-6">
            {/* About Me Widget */}
            <div className=" relative bg-[#2a2a2a] rounded-3xl p-4 shadow-lg">
              <span className="absolute z-10 w-8 h-8 top-5 left-2   rounded-full bg-[#040404] flex items-center justify-center hover:bg-[#3a3a3a] transition-colors shrink-0">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9ca3af"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <path d="M12 17h.01" />
                </svg>
              </span>{" "}
              <span className="absolute z-10 w-8 h-8 top-1/2 left-1  flex items-center justify-center hover:bg-[#3a3a3a] transition-colors shrink-0">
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
              </span>{" "}
              <TabNavigation
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
              <AboutMe activeTab={activeTab} />
            </div>
            <div className="h-1 mx-10  bg-[#3a3a3a]"></div>

            {/* Gallery Widget */}
            <Gallery />
            <div className="h-1 mx-10 bg-[#3a3a3a]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;

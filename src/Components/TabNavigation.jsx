import React, { useState, useRef, useLayoutEffect } from "react";

const tabs = ["About Me", "Experiences", "Recommended"];

const TabNavigation = ({ activeTab, setActiveTab }) => {
  const tabRefs = useRef([]);

  const [pillStyle, setPillStyle] = useState({
    width: 0,
    left: 0,
    opacity: 0,
  });

  useLayoutEffect(() => {
    const activeTabIndex = tabs.indexOf(activeTab);
    const activeTabElement = tabRefs.current[activeTabIndex];

    if (activeTabElement) {
      const { clientWidth, offsetLeft } = activeTabElement;

      setPillStyle({
        width: clientWidth,
        left: offsetLeft,
        opacity: 1,
      });
    }
  }, [activeTab]);

  return (
    <div className="relative flex justify-between mb-8 mx-8 bg-[#1f1f1f] rounded-2xl p-1.5">
      {/* Dark shadow below */}
      <div
        className="absolute bg-black/50  rounded-xl blur-md transition-all duration-300"
        style={{
          width: pillStyle.width + 12,
          left: pillStyle.left - 6,
          top: "0.5rem",
          bottom: "-0.5rem",
          opacity: pillStyle.opacity,
          zIndex: 0,
        }}
      />

      {/* Bright highlight above */}
      <div
        className="absolute bg-white/10 rounded-xl blur-sm transition-all duration-300"
        style={{
          width: pillStyle.width + 8,
          left: pillStyle.left - 4,
          top: "-0.25rem",
          bottom: "1rem",
          opacity: pillStyle.opacity,
          zIndex: 0,
        }}
      />

      {/* The main pill element */}
      <div
        className="absolute bg-[#2a2a2a] rounded-xl shadow-lg transition-all duration-300"
        style={{
          ...pillStyle,
          top: "0.375rem",
          bottom: "0.375rem",
          zIndex: 1,
        }}
      />

      {/* Buttons */}
      {tabs.map((tab, index) => (
        <button
          key={tab}
          ref={(el) => (tabRefs.current[index] = el)}
          onClick={() => setActiveTab(tab)}
          className={`relative z-10 px-14 py-2.5 text-sm font-medium transition-all duration-300 ${
            activeTab === tab ? "text-white" : "text-[#9ca3af] hover:text-white"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;

import React from "react";

const AboutMe = ({ activeTab }) => {
  const content = {
    "About Me": `Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.

I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...`,
    Experiences: `I have over 10 years of experience in sales and customer relationship management. Throughout my career, I've worked with Fortune 500 companies and helped them achieve their business goals.

My expertise includes solution selling, account management, and building long-term client relationships. I'm passionate about understanding customer needs and delivering value.`,
    Recommended: `Based on your interests and professional goals, I'd recommend exploring our advanced CRM features and automation tools. These can significantly improve your team's productivity.

I'd also suggest attending our upcoming webinar on sales strategies for 2025. It's a great opportunity to learn from industry experts and network with peers.`,
  };

  return (
    <div className="mt-4">
      <div
        className="h-[175px] overflow-y-auto pr-2"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#4a4a4a rgba(58, 58, 58, 0.3)",
        }}
      >
        <div className="text-[#d1d5db] mx-8  text-lg leading-relaxed whitespace-pre-line">
          {content[activeTab]}
        </div>
      </div>

      <style jsx>{`
        div::-webkit-scrollbar {
          width: 4px;
        }

        div::-webkit-scrollbar-track {
          background: transparent;
        }

        div::-webkit-scrollbar-thumb {
          background: #4a4a5a;
          border-radius: 10px;
        }

        div::-webkit-scrollbar-thumb:hover {
          background: #5a5a6a;
        }
      `}</style>
    </div>
  );
};

export default AboutMe;

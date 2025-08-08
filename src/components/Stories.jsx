import React, { useState } from "react";
import img1 from "../assets/sami.jpg";
import img2 from "../assets/rashid.jpeg";
import img3 from "../assets/haris.jpeg";

const Stories = () => {
  const [stories, setStories] = useState([
    {
      id: 1,
      image: img1,
      name: "Sami",
    },
    {
      id: 2,
      image: img2,
      name: "Rashid",
    },
    {
      id: 3,
      image: img3,
      name: "Haris",
    },
  ]);

  return (
    <div className="bg-black text-white p-4 border border-red-200 w-screen">
      <h3 className="text-3xl font-bold text-red-600 mb-3 text-center">
        Stories
      </h3>

      {/* ✅ Stories Container */}
      <div className=" space-x-4 overflow-x-auto no-scrollbar flex justify-center">
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col items-center">
            {/* ✅ Story Circle */}
            <div className="w-20 h-20 rounded-full border-2 border-green-600 overflow-hidden ">
              <img
                src={story.image}
                alt={story.name}
                className="w-full h-full object-cover "
              />
            </div>
            <p className="text-xs mt-1  text-white">{story.name}</p>
          </div>
        ))}

        {/* ✅ Add Story Button */}
        <button
          onClick={() => alert("Add Story Feature Coming Soon!")}
          className="w-20 h-20 flex items-center justify-center rounded-full border-2 border-red-500  text-white hover:bg-gray-300"
        >
          Add+
        </button>
      </div>
    </div>
  );
};

export default Stories;

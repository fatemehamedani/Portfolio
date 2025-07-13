import React from "react";

const SubHeroSection = () => {
  return (
    <div
      className="w-full border-y border-lightGrey text-lightGrey uppercase flex justify-around items-center xl:text-4xl md:
      text-2xl sm:text-4xl gap-4 py-8 bg-brown"
    >
      <p className="md:block sm:hidden">Fast Leaner</p>
      <p className="md:block sm:hidden">Team Work</p>
      <p>Details Master</p>
    </div>
  );
};

export default SubHeroSection;

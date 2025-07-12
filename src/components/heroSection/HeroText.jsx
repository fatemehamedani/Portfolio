import React from "react";

const HeroText = () => {
  return (
    <div className="flex flex-col gap-4 h-full justify-center md:text-left sm:text-center">
      <h2 className="lg:text-2xl md:text-xl uppercase text-cyan">
        FRONT-END WEB DEVELOPER
      </h2>
      <h1 className="md:text-[2.8rm] lg:text-6xl sm:text-4xl font-bold font-special text-orange">
        FATEMEH HAMEDANI
      </h1>
      <p className="text-lg mt-4 text-white">
        On my way to becoming a <br /> full-fledged web developer
      </p>
    </div>
  );
};

export default HeroText;

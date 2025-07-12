import React from "react";
import HeroText from "./HeroText";
import HeroPic from "./HeroPic";
import HeroGradient from "./HeroGradient";

const HeroMain = () => {
  return (
    <div className="pt-40 pb-16">
      <HeroText />
      <HeroPic />
      <HeroGradient />
    </div>
  );
};

export default HeroMain;

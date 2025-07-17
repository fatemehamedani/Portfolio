import React from "react";
import ExperienceInfo from "./ExperienceInfo";

const ExperienceTopLeft = () => {
  return (
    <div className="flex flex-col gap-6 w-[300px]">
      <p className="text-orange text-3xl uppercase font-bold font-special text-center">
        Since 2023
      </p>
      <div className="flex justify-center items-center gap-4">
        <ExperienceInfo number={1} text="Years" />
        <p className="font-bold text-6xl text-lightBrown">-</p>
        <ExperienceInfo number={3} text="WebSites" />
      </div>
      <p className="text-center text-white">
        {" "}
        With 1 years of experience building dynamic and user-friendly web
        applications.
      </p>
      <ExperienceInfo number="$100" text="Max Budget" />
    </div>
  );
};

export default ExperienceTopLeft;

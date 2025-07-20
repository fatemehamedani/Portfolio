import React from "react";

const SingleExperience = ({ experience }) => {
  return (
    <div className="md:h-[350px] md:w-[240px] sm:h-auto sm:w-full border-2 border-orange border-dashed rounded-2xl p-4 mt-12 ">
      <p className="font-bold text-cyan">{experience.project}</p>
      <p className="text-orange">{experience.owner}</p>
      <p className="text-lightGrey">{experience.date}</p>
      <ul className="list-disc mt-4 pl-4 text-white">
        {experience.responsibilities.map((res, index) => {
          return <li key={index}>{res}</li>;
        })}
      </ul>
    </div>
  );
};

export default SingleExperience;

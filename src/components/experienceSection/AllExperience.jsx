import React from "react";
import SingleExperience from "./SingleExperience";
import { FaArrowRight } from "react-icons/fa";

const experiences = [
  {
    project: "game-hub",
    owner: "fatemeh",
    date: "2025",
    responsibilities: [
      "Implementing reusable components.",
      "Working on the performance of web applications.",
      "Generating new ideas for better user experience.",
    ],
  },
  {
    project: "react-query",
    owner: "hamedani",
    date: "2025",
    responsibilities: [
      "Data fetching & caching",
      "Automatic background refetch",
      "Query invalidation control",
      "Mutation and optimistic updates",
    ],
  },
  {
    project: "coming soon",
    owner: "fai",
    date: "2025",
    responsibilities: ["1.,2.,3.,4."],
  },
];

const AllExperience = () => {
  return (
    <div className="flex md:flex-row sm:flex-col items-center justify-between">
      {experiences.map((experience, index) => {
        return (
          <>
            <SingleExperience key={index} experience={experience} />
            {index < 2 ? (
              <FaArrowRight className="text-6xl text-orange lg:block sm:hidden" />
            ) : (
              ""
            )}
          </>
        );
      })}
    </div>
  );
};

export default AllExperience;

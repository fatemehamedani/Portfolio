import React from "react";
import ProjectText from "./ProjectsText";
import SingleProject from "./SingleProject";

const projects = [
  {
    name: "project 1",
    year: "2025",
    align: "right",
    image: "../../public/images/website-img-1.jpg",
    link: "#",
  },
  {
    name: "project 2",
    year: "2025",
    align: "left",
    image: "../../public/images/website-img-2.jpg",
    link: "#",
  },
  {
    name: "project 3",
    year: "2025",
    align: "right",
    image: "../../public/images/website-img-3.jpg",
    link: "#",
  },
  {
    name: "project 4",
    year: "2025",
    align: "left",
    image: "../../public/images/website-img-4.jpg",
    link: "#",
  },
];

const ProjectMain = () => {
  return (
    <div>
      <ProjectText />
      <div>
        {projects.map((project, index) => {
          return (
            <SingleProject
              key={index}
              name={project.name}
              year={project.year}
              align={project.align}
              image={project.image}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ProjectMain;

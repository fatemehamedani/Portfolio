import React from "react";

const links = [
  { links: "About Me", section: "about" },
  { links: "Skills", section: "skills" },
  { links: "Experience", section: "experience" },
  { links: "Projects", section: "projects" },
  { links: "Contact", section: "contact" },
];

const FooterMain = () => {
  return (
    <div className="px-4">
      <div className="w-full h-[1px] bg-lightGrey mt-24"></div>
      <div className="md:flex sm:hidden justify-between mt-4 max-w-[1200px] mx-auto">
        <p className="text-3xl text-lightGrey">Fatemeh Hamedani</p>
        <ul className="flex text-xl gap-4 text-lightGrey">
          {links.map((item, index) => {
            return (
              <li key={index}>
                <a
                  href="#"
                  className="hover:text-white transition-all duration-500 cursor-pointer "
                >
                  {item.links}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="max-w-[1200px] mx-auto text-right mt-2 mb-12 text-sm text-lightBrown">
        © 2025 Fatemeh Hamedani | All Right Reserved.{" "}
      </p>
    </div>
  );
};

export default FooterMain;

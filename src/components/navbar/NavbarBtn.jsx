import { LuArrowDownRight } from "react-icons/lu";
import React from "react";

const NavbarBtn = () => {
  return (
    <button className="px-4 py-2 text-white font-bold text-xl rounded-full border border-cyan gap-1 flex items-center bg-gradient-to-r from-cyan to-orange hover:border-orange hover:scale-110 transition-all duration-500 hover:shadow-cyanShadow ">
      Hire Me
      <div className="sm:hidden md:block">
        <LuArrowDownRight />
      </div>
    </button>
  );
};

export default NavbarBtn;

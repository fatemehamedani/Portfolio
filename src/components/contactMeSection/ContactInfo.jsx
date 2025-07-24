import React from "react";
import SingleInfo from "./SingleInfo";
import { MdOutlineEmail } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";

const ContactInfo = () => {
  return (
    <div className="flex flex-col text-white gap-4 ">
      <SingleInfo text="ftmehmdni1380@gmail.com" Image={MdOutlineEmail} />
      <SingleInfo text="+98 9929999999" Image={FiPhone} />
      <SingleInfo text="Isfahan, Iran" Image={IoLocationOutline} />
    </div>
  );
};

export default ContactInfo;

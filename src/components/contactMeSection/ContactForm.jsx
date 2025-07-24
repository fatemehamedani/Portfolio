import React from "react";
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const form = useRef();

  return (
    <div>
      <form action="" className="flex flex-col gap-4" ref={form}>
        <input
          type="text"
          placeholder="Your Name"
          required
          className="bg-lightGrey rounded-lg h-12 px-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          required
          className="bg-lightGrey rounded-lg h-12 px-2"
        />
        <textarea
          type="text"
          placeholder="Message"
          rows="9"
          cols="50"
          required
          className="bg-lightGrey rounded-lg h-12 px-2"
        />
        <button
          type="submit"
          className="bg-cyan border border-cyan rounded-lg px-2 h-12 w-full transition-all duration-500 hover:bg-darkCyan text-white font-bold text-xl  "
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ContactForm;

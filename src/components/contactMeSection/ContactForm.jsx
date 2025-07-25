import React, { useState } from "react";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const handleName = (e) => {
    setName(e.target.value);
  };
  const handleEmail = (e) => {
    setEmail(e.target.value);
  };
  const handleMessage = (e) => {
    setMessage(e.target.value);
  };

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_wgvdgdb", "template_igwefpl", form.current, {
        publicKey: "c19_-D4D_kE-XYlSk",
      })
      .then(
        () => {
          setName("");
          setMessage("");
          setEmail("");
          setSuccess("Message Sent!");
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <div>
      <p className="text-cyan">{success}</p>
      <form
        action=""
        className="flex flex-col gap-4 text-white"
        ref={form}
        onSubmit={sendEmail}
      >
        <input
          name="to_name"
          type="text"
          placeholder="Your Name"
          required
          className="bg-lightGrey rounded-lg h-12 px-2"
          value={name}
          onChange={handleName}
        />
        <input
          name="from_email"
          type="email"
          placeholder="Your Email"
          required
          className="bg-lightGrey rounded-lg h-12 px-2"
          value={email}
          onChange={handleEmail}
        />
        <textarea
          name="message"
          type="text"
          placeholder="Message"
          rows="9"
          cols="50"
          required
          className="bg-lightGrey rounded-lg p-2"
          value={message}
          onChange={handleMessage}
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

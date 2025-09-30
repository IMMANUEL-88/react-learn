import React from "react";

const Footer = () => {
  return (
    <div className="flex justify-between text-stone-400 bg-blue-100 p-4">
      <div>(this is not a real site)</div>
      <div>
        Made with <i className="fa-solid fa-heart text-red-400"></i> and
        <a
          className="underline test-stone-600 mx-2"
          href="https://tailwindcss.com"
          target="_blank"
        >
          Tailwind CSS
        </a>
      </div>
      <div>Created by Immanuel Jeyam</div>
    </div>
  );
};

export default Footer;

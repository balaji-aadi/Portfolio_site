import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full border-t border-neutral-200 bg-white mt-auto">
      <div className="max-w-7xl mx-auto py-7 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center text-sm md:text-[15px] font-medium text-[#111827]">
        <span className="order-2 md:order-1 text-neutral-600">
          {new Date().getFullYear()} &copy; All Rights Reserved.
        </span>

        <div className="flex flex-wrap items-center justify-center gap-1.5 order-1 md:order-2">
          <span>Built with</span>
          <span className="text-[#E34234] text-lg leading-none">&#9829;</span>
          <span>by</span>
          <a
            href="mailto:balajiaadi2000@gmail.com"
            className="font-semibold text-[#111827] hover:text-[#E34234] underline underline-offset-4 transition-colors"
          >
            balajiaadi2000@gmail.com
          </a>
        </div>

        <Link
          to="/"
          className="font-semibold text-[#E34234] hover:text-[#111827] underline underline-offset-4 transition-colors order-3"
        >
          Bolo Namaste
        </Link>
      </div>
    </footer>
  );
};

export default Footer;

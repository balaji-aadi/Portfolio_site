import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { AiFillGithub } from "react-icons/ai";
import { BsLinkedin } from "react-icons/bs";
import { SiGmail, SiLeetcode } from "react-icons/si";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const CustomLink = ({ href, title }) => {
  return (
    <Link to={href} className="font-semibold text-black hover:text-purple-600 transition-colors outline-none focus:outline-none">
      {title}
    </Link>
  );
};

const Navbar = () => {
  const [nav, setNav] = useState(false);

  const links = [
    { id: 1, link: "Home", path: "/" },
    { id: 2, link: "About", path: "/about" },
    { id: 3, link: "Projects", path: "/projects" },
    { id: 4, link: "Gallery", path: "/gallery" },
  ];

  return (
    <nav className="sticky top-0 w-full py-4 lg:py-6 flex items-center justify-center bg-white z-50 px-8">
      {/* MOBILE: Hamburger & Logo */}
      <div
        onClick={() => setNav(!nav)}
        className="cursor-pointer z-50 text-black lg:hidden absolute left-8 top-1/2 -translate-y-1/2"
      >
        {nav ? <FaTimes size={28} /> : <FaBars size={28} />}
      </div>
      <div className="lg:hidden">
        <Logo />
      </div>

      {/* DESKTOP: Full Bar */}
      <div className="hidden lg:flex items-center justify-between w-full max-w-7xl">
        <div className="flex gap-10">
          {links.map(({ id, link, path }) => (
            <CustomLink key={id} href={path} title={link} />
          ))}
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
            <Logo />
        </div>

        <div className="flex gap-6">
          <Link to="https://github.com/balaji-aadi" target="_blank" className="text-gray-900 hover:-translate-y-1 transition-transform outline-none focus:outline-none">
            <AiFillGithub size={26} />
          </Link>
          <Link to="https://www.linkedin.com/in/balajiaadi2000/" target="_blank" className="text-blue-600 hover:-translate-y-1 transition-transform outline-none focus:outline-none">
            <BsLinkedin size={22} />
          </Link>
          <Link to="mailto:balajiaadi2000@gmail.com" target="_blank" className="text-red-500 hover:-translate-y-1 transition-transform outline-none focus:outline-none">
            <SiGmail size={22} />
          </Link>
          <Link to="https://leetcode.com/Aadi2000/" target="_blank" className="text-[#FFA116] hover:-translate-y-1 transition-transform outline-none focus:outline-none">
            <SiLeetcode size={22} />
          </Link>
        </div>
      </div>

      {/* MOBILE MENU DRAWER */}
      {nav && (
        <div className="w-full h-screen flex flex-col justify-center items-center z-[60] fixed top-0 left-0 bg-white">
          <button onClick={() => setNav(false)} className="absolute left-8 top-6 text-black">
            <FaTimes size={28} />
          </button>
          <ul className="flex flex-col items-center gap-10 mb-12">
            {links.map(({ id, link, path }) => (
              <Link to={path} key={id} onClick={() => setNav(false)}>
                <li className="text-4xl font-black text-gray-900 hover:text-purple-600 transition-all uppercase tracking-tighter">
                  {link}
                </li>
              </Link>
            ))}
          </ul>
          <div className="flex gap-8 text-3xl">
            <Link to="https://github.com/balaji-aadi" target="_blank" className="text-gray-900"><AiFillGithub /></Link>
            <Link to="https://www.linkedin.com/in/balajiaadi2000/" target="_blank" className="text-blue-600"><BsLinkedin /></Link>
            <Link to="mailto:balajiaadi2000@gmail.com" target="_blank" className="text-red-500"><SiGmail /></Link>
            <Link to="https://leetcode.com/Aadi2000/" target="_blank" className="text-[#FFA116]"><SiLeetcode /></Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

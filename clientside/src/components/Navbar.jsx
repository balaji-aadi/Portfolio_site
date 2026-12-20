import React, { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { AiFillGithub } from "react-icons/ai";
import { BsLinkedin } from "react-icons/bs";
import { SiGmail, SiLeetcode } from "react-icons/si";
import { Link, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent
} from "framer-motion";
import Logo from "./Logo";

const UPWARD_REVEAL_THRESHOLD = 95;

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const upScrollAccRef = useRef(0);
  const downScrollAccRef = useRef(0);
  const ignoreScrollUntilRef = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (performance.now() < ignoreScrollUntilRef.current) return;

    const previous = scrollY.getPrevious() ?? 0;
    const delta = latest - previous;
    setScrolled(latest > 12);

    if (nav) {
      setHidden(false);
      upScrollAccRef.current = 0;
      downScrollAccRef.current = 0;
      return;
    }

    if (latest <= 72) {
      setHidden(false);
      upScrollAccRef.current = 0;
      downScrollAccRef.current = 0;
      return;
    }

    if (delta > 0) {
      upScrollAccRef.current = 0;
      downScrollAccRef.current += delta;
      if (latest > 100 && downScrollAccRef.current > 18) {
        setHidden(true);
      }
    } else if (delta < 0) {
      downScrollAccRef.current = 0;
      upScrollAccRef.current += Math.abs(delta);
      if (upScrollAccRef.current >= UPWARD_REVEAL_THRESHOLD) {
        setHidden(false);
      }
    }
  });

  useEffect(() => {
    ignoreScrollUntilRef.current = performance.now() + 180;
    setNav(false);
    setHidden(false);
    setScrolled(false);
    upScrollAccRef.current = 0;
    downScrollAccRef.current = 0;
  }, [pathname]);

  const links = [
    { id: 1, link: "Home", path: "/" },
    { id: 2, link: "About", path: "/about" },
    { id: 3, link: "Projects", path: "/projects" },
    { id: 4, link: "Gallery", path: "/gallery" }
  ];

  const socials = [
    {
      href: "https://github.com/balaji-aadi",
      label: "GitHub",
      icon: <AiFillGithub size={22} />
    },
    {
      href: "https://www.linkedin.com/in/balajiaadi2000/",
      label: "LinkedIn",
      icon: <BsLinkedin size={19} />
    },
    {
      href: "mailto:balajiaadi2000@gmail.com",
      label: "Email",
      icon: <SiGmail size={19} />
    },
    {
      href: "https://leetcode.com/Aadi2000/",
      label: "LeetCode",
      icon: <SiLeetcode size={19} />
    }
  ];

  return (
    <motion.header
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0 }
      }}
      initial="visible"
      animate={hidden && !nav ? "hidden" : "visible"}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 w-full z-50 transition-colors duration-200 ${scrolled
        ? "bg-white border-neutral-200"
        : "bg-white border-neutral-200/70"
        }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative">
        {/* MOBILE: Hamburger */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setNav(!nav)}
          className="cursor-pointer z-50 text-[#111827] hover:text-[#E34234] transition-colors lg:hidden p-2 -ml-2"
          aria-label={nav ? "Close navigation menu" : "Open navigation menu"}
        >
          {nav ? <FaTimes size={22} /> : <FaBars size={22} />}
        </motion.button>

        {/* MOBILE: Centered Logo */}
        <div className="lg:hidden absolute left-1/2 -translate-x-1/2">
          <Logo />
        </div>

        {/* MOBILE: Quick GitHub Link */}
        <div className="lg:hidden flex items-center">
          <a
            href="https://github.com/balaji-aadi"
            target="_blank"
            rel="noreferrer"
            className="text-[#111827] hover:text-[#E34234] transition-colors p-1"
            aria-label="GitHub"
          >
            <AiFillGithub size={22} />
          </a>
        </div>

        {/* DESKTOP: Clean Links with Pure GPU ScaleX Underline */}
        <div className="hidden lg:flex items-center gap-9 xl:gap-12">
          {links.map(({ id, link, path }) => {
            const isActive = pathname === path;
            return (
              <Link
                key={id}
                to={path}
                className={`relative py-2 text-sm xl:text-[15px] font-bold tracking-wide transition-colors outline-none ${isActive
                  ? "text-[#E34234]"
                  : "text-[#111827] hover:text-[#E34234]"
                  }`}
              >
                <span>{link}</span>
                {isActive && (
                  <motion.span
                    key={`underline-${path}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="origin-left absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#E34234]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* DESKTOP: Centered Logo */}
        <div className="hidden lg:block absolute left-1/2 -translate-x-1/2">
          <Logo />
        </div>

        {/* DESKTOP: Social Links */}
        <div className="hidden lg:flex items-center gap-6">
          {socials.map(({ href, label, icon }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2, scale: 1.12 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
              className="text-[#111827] hover:text-[#E34234] transition-colors"
              aria-label={label}
            >
              {icon}
            </motion.a>
          ))}
        </div>
      </nav>

      {/* MOBILE MENU DRAWER */}
      <AnimatePresence>
        {nav && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 w-full h-screen flex flex-col justify-center items-center z-[60] bg-white px-6"
          >
            <button
              type="button"
              onClick={() => setNav(false)}
              className="absolute left-4 top-6 p-2 text-[#111827] hover:text-[#E34234] transition-colors"
              aria-label="Close navigation menu"
            >
              <FaTimes size={24} />
            </button>

            <ul className="flex flex-col items-center gap-6 mb-10">
              {links.map(({ id, link, path }, idx) => {
                const isActive = pathname === path;
                return (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + idx * 0.05 }}
                  >
                    <Link
                      to={path}
                      onClick={() => setNav(false)}
                      className={`text-2xl sm:text-3xl font-extrabold uppercase tracking-tight transition-colors ${isActive
                        ? "text-[#E34234]"
                        : "text-[#111827] hover:text-[#E34234]"
                        }`}
                    >
                      {link}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="flex items-center gap-7 text-2xl"
            >
              {socials.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#111827] hover:text-[#E34234] transition-colors"
                  aria-label={label}
                >
                  {icon}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;

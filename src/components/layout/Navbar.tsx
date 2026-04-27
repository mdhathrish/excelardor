"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    if (isHomePage) {
      setIsScrolled(window.scrollY > 80); // Set initial state
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setIsScrolled(true);
    }
  }, [isHomePage]);

  // UPDATED NAV LINKS ORDER: 
  // Home -> Projects -> Services -> About Us
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    // { name: "Privacy Policy", href: "/privacy policy" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled
        ? "py-3 bg-black/80 backdrop-blur-xl border-b border-white/5 shadow-2xl"
        : "py-6 bg-transparent"
        }`}
    >
      <div className="w-full px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 relative z-10 group shrink-0">
          <div className="w-12 h-12 flex items-center justify-center overflow-hidden rounded-xl group-hover:scale-105 transition-transform duration-300">
            <img
              src="/Logo/Untitled design logo.png"
              alt="Excel Ardor Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-white font-bold tracking-tight text-xl uppercase whitespace-nowrap">
            EXCEL ARDOR
          </span>
        </Link>

        {/* Center Navigation Links */}
        <div className="hidden md:flex items-center gap-10 relative z-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[13px] font-medium transition-all duration-300 uppercase tracking-[0.2em] relative ${
                  isActive ? "text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" : "text-white/60 hover:text-white"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block relative z-10">
          <Link
            href="/contact"
            className="relative px-8 py-2.5 rounded-full text-[14px] font-bold bg-white text-black transition-all flex items-center justify-center shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            Contact us
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-black/90 backdrop-blur-2xl border-t border-white/5 overflow-hidden"
          >
            <div className="flex flex-col gap-1 p-6">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                >
                  <Link
                    href={link.href}
                    className="block py-3 text-lg font-medium text-white/70 hover:text-white transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/contact"
                className="relative mt-6 px-8 py-4 rounded-full text-[15px] font-bold bg-white text-black transition-all duration-300 flex items-center justify-center shadow-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
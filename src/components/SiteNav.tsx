"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/#about-me" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY >= 200);
    const closeMenuOnDesktop = () => {
      if (window.matchMedia("(min-width: 941px)").matches) {
        setMenuOpen(false);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState);
    window.addEventListener("resize", closeMenuOnDesktop);

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", closeMenuOnDesktop);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav id="navbar" className={scrolled ? "bgColor" : undefined}>
      <div className="container d-flex">
        <div className="d-flex h-left">
          <Image
            className="logo"
            src="/resources/img/Logo-Jerry-White.svg"
            alt="logo"
            width={52}
            height={100}
          />
          <p className="name">JSNV</p>
        </div>
        <button
          id="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-controls="menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Image
            id="menu-icon"
            src="/resources/img/menu-icon.png"
            alt=""
            width={180}
            height={180}
          />
        </button>
        <ul id="menu-desktop">
          {navigation.map((item) => (
            <li key={item.label}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <ul
          id="menu"
          style={{ display: menuOpen ? "block" : "none" }}
          aria-hidden={!menuOpen}
        >
          {navigation.map((item) => (
            <li className="menu" key={item.label}>
              <a href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

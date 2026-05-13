import React from "react";
import Image from "next/image";
import logoTorsi from "@/images/logotorsiev.png";
import logoTorsiWhite from "@/images/logotorsiev-white.svg";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from 'next/link'

export default function Navbar() {
  const router = useRouter();
  const isActive = (path: string) =>
    router.pathname === path
      ? "font-semibold text-accent text-[15px]"
      : "hover:text-accent hover:bg-transparent active:bg-transparent !bg-transparent text-[15px] transition-colors";

  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-white text-primary shadow-md border-neutral-border"
            : "bg-transparent text-white border-transparent"
        }`}
      >
        <div className="navbar lg:pr-12 lg:pl-12">
          <div className="flex-1 flex lg:justify-between items-center">
            {/* Logo and Mobile Menu */}
            <div className="navbar-start flex items-center gap-2">
              <div className="lg:hidden">
                <div className="dropdown">
                  <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 6h16M4 12h8m-8 6h16"
                      />
                    </svg>
                  </div>
                  <ul
                    tabIndex={0}
                    className="menu menu-sm dropdown-content bg-neutral-light text-primary rounded-lg z-[1] mt-3 w-52 p-3 shadow-lg border border-neutral-border"
                  >
                    <li><Link href="/" className="rounded">HOME</Link></li>
                    <li><Link href="/about" className="rounded">ABOUT</Link></li>
                    <li>
                      <details>
                        <summary className="rounded">SERVICES</summary>
                        <ul className="p-2">
                          <li><Link href="/services#charging">Charging Station</Link></li>
                          <li><Link href="/services#conversion">ICE to EV Conversion</Link></li>
                          <li><Link href="/services#stroom">Stroom!</Link></li>
                        </ul>
                      </details>
                    </li>
                    <li><Link href="/partnership" className="rounded">PARTNER</Link></li>
                    <li><Link href="/contact" className="rounded">CONTACT</Link></li>
                  </ul>
                </div>
              </div>

              {/* Logo */}
              <Link href="/" className="btn btn-ghost p-0 h-auto hover:bg-transparent">
                {isScrolled ? (
                  <Image src={logoTorsi} alt="Logo" className="w-28 md:w-32" />
                ) : (
                  <Image src={logoTorsiWhite} alt="Logo" className="w-28 md:w-32" />
                )}
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal gap-1">
                <li><Link href="/" className={`rounded ${isActive("/")}`}>HOME</Link></li>
                <li><Link href="/about" className={`rounded ${isActive("/about")}`}>ABOUT</Link></li>
                <li>
                  <details className="rounded">
                    <summary className={`rounded ${isActive("/services")}`}>SERVICES</summary>
                    <ul className="menu bg-neutral-light text-primary rounded-lg shadow-lg border border-neutral-border mt-2 p-2">
                      <li><Link href="/services#charging" className="rounded">Charging Station</Link></li>
                      <li><Link href="/services#conversion" className="rounded">ICE to EV Conversion</Link></li>
                      <li><Link href="/services#stroom" className="rounded">Stroom!</Link></li>
                    </ul>
                  </details>
                </li>
                <li><Link href="/partnership" className={`rounded ${isActive("/partnership")}`}>PARTNER</Link></li>
                <li><Link href="/contact" className={`rounded ${isActive("/contact")}`}>CONTACT</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

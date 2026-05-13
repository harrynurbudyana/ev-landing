// import React from "react";
import Image from "next/image";
import Link from "next/link";
import logoTorsiFooter from "@/images/logotorsi-footer.svg";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto max-w-screen-xl px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <Image
              className="w-40 mb-4"
              src={logoTorsiFooter}
              alt="Torsi EV Logo"
            />
            <p className="font-light text-neutral-light leading-relaxed text-sm">
              Innovating Green Mobility,
              <br />
              Inspiring Future Generations
            </p>
          </div>

          {/* Services Section */}
          <div>
            <h6 className="text-lg font-semibold mb-4 text-accent">Services</h6>
            <ul className="space-y-2">
              <li>
                <Link href="/services#charging" className="text-neutral-light hover:text-accent transition-colors text-sm">
                  Charging Station
                </Link>
              </li>
              <li>
                <Link href="/services#conversion" className="text-neutral-light hover:text-accent transition-colors text-sm">
                  ICE to EV Conversion
                </Link>
              </li>
              <li>
                <Link href="/services#stroom" className="text-neutral-light hover:text-accent transition-colors text-sm">
                  STROOM! Electric Vehicle
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Section */}
          <div>
            <h6 className="text-lg font-semibold mb-4 text-accent">Company</h6>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-neutral-light hover:text-accent transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link href="/partnership" className="text-neutral-light hover:text-accent transition-colors text-sm">
                  Partners
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-neutral-light hover:text-accent transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Section */}
          <div>
            <h6 className="text-lg font-semibold mb-4 text-accent">Follow Us</h6>
            <div className="flex gap-4">
              <a href="mailto:torsiev.id@gmail.com" className="text-neutral-light hover:text-accent transition-colors" title="Email">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 7.535V17a3 3 0 0 1-2.824 2.995L19 20H5a3 3 0 0 1-2.995-2.824L2 17V7.535l9.445 6.297l.116.066a1 1 0 0 0 .878 0l.116-.066z" />
                  <path d="M19 4c1.08 0 2.027.57 2.555 1.427L12 11.797l-9.555-6.37a3 3 0 0 1 2.354-1.42L5 4z" />
                </svg>
              </a>
              <a href="#" className="text-neutral-light hover:text-accent transition-colors" title="LinkedIn">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.303 2.25H6.697A4.447 4.447 0 0 0 2.25 6.697v10.606a4.447 4.447 0 0 0 4.447 4.447h10.606a4.447 4.447 0 0 0 4.447-4.447V6.697a4.447 4.447 0 0 0-4.447-4.447m-8.46 15.742a.4.4 0 0 1-.4.423h-1.78a.41.41 0 0 1-.4-.412V10.6a.4.4 0 0 1 .4-.411h1.78a.4.4 0 0 1 .4.411zM7.52 8.632a1.467 1.467 0 1 1 .022-2.935A1.467 1.467 0 0 1 7.52 8.63m10.817 9.35a.39.39 0 0 1-.378.388H16.08a.39.39 0 0 1-.378-.389v-3.424c0-.511.156-2.223-1.356-2.223c-1.179 0-1.412 1.2-1.457 1.734v3.991a.39.39 0 0 1-.378.39h-1.823a.39.39 0 0 1-.389-.39v-7.493a.39.39 0 0 1 .39-.378h1.822a.39.39 0 0 1 .39.378v.645a2.59 2.59 0 0 1 2.434-1.112c3.035 0 3.024 2.835 3.024 4.447z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/coe.smartev/" className="text-neutral-light hover:text-accent transition-colors" title="Instagram">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M13.028 2c1.125.003 1.696.009 2.189.023l.194.007c.224.008.445.018.712.03c1.064.05 1.79.218 2.427.465c.66.254 1.216.598 1.772 1.153a4.9 4.9 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428c.012.266.022.487.03.712l.006.194c.015.492.021 1.063.023 2.188l.001.746v1.31a79 79 0 0 1-.023 2.188l-.006.194c-.008.225-.018.446-.03.712c-.05 1.065-.22 1.79-.466 2.428a4.9 4.9 0 0 1-1.153 1.772a4.9 4.9 0 0 1-1.772 1.153c-.637.247-1.363.415-2.427.465l-.712.03l-.194.006c-.493.014-1.064.021-2.189.023l-.746.001h-1.309a78 78 0 0 1-2.189-.023l-.194-.006a63 63 0 0 1-.712-.031c-1.064-.05-1.79-.218-2.428-.465a4.9 4.9 0 0 1-1.771-1.153a4.9 4.9 0 0 1-1.154-1.772c-.247-.637-.415-1.363-.465-2.428l-.03-.712l-.005-.194A79 79 0 0 1 2 13.028v-2.056a79 79 0 0 1 .022-2.188l.007-.194c.008-.225.018-.446.03-.712c.05-1.065.218-1.79.465-2.428A4.9 4.9 0 0 1 3.68 3.678a4.9 4.9 0 0 1 1.77-1.153c.638-.247 1.363-.415 2.428-.465c.266-.012.488-.022.712-.03l.194-.006a79 79 0 0 1 2.188-.023zM12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10m0 2a3 3 0 1 1 .001 6a3 3 0 0 1 0-6m5.25-3.5a1.25 1.25 0 0 0 0 2.5a1.25 1.25 0 0 0 0-2.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-border my-8"></div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-neutral-light text-sm">
            Copyright © {new Date().getFullYear()} - All rights reserved by Torsi EV. Innovating sustainable mobility.
          </p>
        </div>
      </div>
    </footer>
  );
}

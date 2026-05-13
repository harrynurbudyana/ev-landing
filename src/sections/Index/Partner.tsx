import React from "react";
import Image from "next/image";
import Link from "next/link";
import volta from "@/images/volta-light.png";
import dms from "@/images/dms.png";
import telyu from "@/images/telyu.png";
import abe from "@/images/ABELogoWebsiteTransparent.png";
import left from "@/images/left-1.svg";
import right from "@/images/right-1.svg";
import Script from "next/script";

export default function Partner() {
  return (
    <>
      <Script src="https://unpkg.com/aos@2.3.1/dist/aos.js" />

      <div className="w-full bg-neutral-light py-16 md:py-20">
        <div className="container mx-auto max-w-screen-xl px-4">
          <div className="text-center mb-12" data-aos="fade-up">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-2">
              Our Partners
            </h1>
            <div className="w-16 h-1 bg-accent mx-auto mb-6" />
            <p className="text-lg text-gray-600">
              Collaborating with industry leaders to drive innovation
            </p>
          </div>

          <div className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-12 py-8 flex-wrap">
            <div className="flex justify-center" data-aos="zoom-in-up" data-aos-duration="300">
              <Link href="https://telkomuniversity.ac.id" target="_blank" className="hover:opacity-80 transition-opacity">
                <Image className="w-48 h-auto object-contain" src={telyu} alt="telku" />
              </Link>
            </div>
            <div className="flex justify-center" data-aos="zoom-in-up" data-aos-duration="400">
              <Link href="https://voltaindonesia.com" target="_blank" className="hover:opacity-80 transition-opacity">
                <Image className="w-48 h-auto object-contain" src={volta} alt="volta" />
              </Link>
            </div>
            <div className="flex justify-center" data-aos="zoom-in-up" data-aos-duration="500">
              <Link href="https://digitalmultisinergy.co.id/" target="_blank" className="hover:opacity-80 transition-opacity">
                <Image className="w-48 h-auto object-contain" src={dms} alt="dms" />
              </Link>
            </div>
            <div className="flex justify-center" data-aos="zoom-in-up" data-aos-duration="600">
              <Link href="https://alphabetaengineering.id/" target="_blank" className="hover:opacity-80 transition-opacity">
                <Image className="w-48 h-auto object-contain" src={abe} alt="abe" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

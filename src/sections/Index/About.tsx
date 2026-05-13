import Image from "next/image";
import konversi from "@/images/konversi.png";
import React, { useEffect } from "react";
import Script from "next/script";
import Link from "next/link";

export default function About() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.AOS) {
      window.AOS.init({ duration: 1100 });
    }
  }, []);

  return (
    <>
      <Script
        src="https://unpkg.com/aos@2.3.1/dist/aos.js"
        onLoad={() => {
          if (typeof window !== "undefined" && window.AOS) {
            window.AOS.init({ duration: 1100 });
          }
        }}
      />

      <div className="flex flex-col bg-neutral-light">
        <div className="flex flex-col lg:flex-row-reverse">
          <div data-aos="fade-left" className="flex w-full lg:w-1/2">
            <Image
              className="object-cover w-full max-h-96 lg:max-h-screen"
              src={konversi}
              alt="konversi"
            />
          </div>
          <div className="text-primary text-justify bg-neutral-light p-8 md:p-16 lg:p-12 lg:w-1/2 flex flex-col justify-center">
            <div data-aos="fade-right">
              <h1 className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                About Us
              </h1>
              <div className="w-16 h-1 bg-accent mb-6" />
              <p className="mt-6 text-base lg:text-lg leading-relaxed text-gray-700">
                Torsi EV is crucial in supporting the establishment of an
                Electric Vehicle ecosystem through activities encompassing, but
                not limited to, conversion, production, redesign, and
                development of supporting devices, such as charging stations and
                supporting applications. These activities are realized through
                research, dissemination of research findings via community
                service and teaching, and publication and Intellectual Property
                Rights registration.
              </p>
              <Link href="/about">
                <button className="items-center btn btn-sm w-32 h-10 mt-6 bg-accent hover:bg-accent-dark border-none text-white rounded-lg transition-all">
                  See More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

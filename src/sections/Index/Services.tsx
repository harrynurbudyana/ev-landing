import React from "react";
import Image from "next/image";
import charging from "@/images/charging.png";
import left from "@/images/left-1.svg";
import right from "@/images/right-1.svg";
import ice from "@/images/Str-4.png";
import stroom from "@/images/Str-1.png";
import Script from "next/script";
import Link from "next/link";

export default function Services() {
  return (
    <>
      <Script src="https://unpkg.com/aos@2.3.1/dist/aos.js" />

      <div className="container mx-auto max-w-screen-xl px-4 py-16 md:py-20">
        <div className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-2">
            Our Services
          </h1>
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pioneering sustainable mobility through innovative EV solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          <div
            className="bg-white rounded-xl border border-neutral-border overflow-hidden hover:shadow-xl transition-all duration-300"
            data-aos="fade-up"
            data-aos-duration="400"
          >
            <div className="h-48 overflow-hidden bg-gray-100">
              <Image className="w-full h-full object-cover" src={charging} alt="charging" />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-primary mb-3">Charging Station</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                <span className="font-semibold text-primary">EV Charging Station</span> project with 11kW and 22kW type-2 charging stations. Operated in Telkom University Landmark Tower and available to the public.
              </p>
              <Link href="/services#charging">
                <button className="w-full btn btn-sm bg-accent hover:bg-accent-dark border-none text-white rounded-lg transition-all">
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-4"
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

          <div
            className="bg-white rounded-xl border border-neutral-border overflow-hidden hover:shadow-xl transition-all duration-300"
            data-aos="fade-up"
            data-aos-duration="600"
          >
            <div className="h-48 overflow-hidden bg-gray-100">
              <Image className="w-full h-full object-cover" src={ice} alt="ice" />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-primary mb-3">ICE to EV Conversion</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                <span className="font-semibold text-primary">CDC Conversion & Workshop</span> converting five motorcycles based on Honda Vario with redesigned swing arms and optimized battery compartments.
              </p>
              <Link href="/services#conversion">
                <button className="w-full btn btn-sm bg-accent hover:bg-accent-dark border-none text-white rounded-lg transition-all">
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-4"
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

          <div
            className="bg-white rounded-xl border border-neutral-border overflow-hidden hover:shadow-xl transition-all duration-300"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <div className="h-48 overflow-hidden bg-gray-100">
              <Image className="w-full h-full object-cover" src={stroom} alt="stroom" />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-primary mb-3">STROOM! Electric Vehicle</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                <span className="font-semibold text-primary">Stroom</span> is our first electric motorcycle project based on Volta with upgraded bodywork and enhanced instrument cluster.
              </p>
              <Link href="/services#stroom">
                <button className="w-full btn btn-sm bg-accent hover:bg-accent-dark border-none text-white rounded-lg transition-all">
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-4"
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

import React from "react";
import Image from "next/image";
import str2 from "@/images/Str-2-min.png";

export default function Hero() {
  return (
    <div className="hero min-h-screen relative bg-gradient-to-br from-primary via-primary to-secondary">
      <Image
        className="h-screen w-full object-cover absolute inset-0"
        src={str2}
        alt="background"
      />
      <div className="hero-overlay bg-black bg-opacity-40 absolute inset-0"></div>
      <div className="hero-content text-center relative z-10 p-4 md:p-12">
        <div className="max-w-2xl">
          <h1
            className="mb-4 text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            data-aos="fade-up"
            data-aos-duration={800}
          >
            Welcome to Torsi EV
          </h1>
          <p
            className="mb-8 text-lg md:text-xl lg:text-2xl text-neutral-light font-light"
            data-aos="fade-up"
            data-aos-duration={1000}
          >
            Innovating Green Mobility, Inspiring Future Generations
          </p>
          <div data-aos="fade-up" data-aos-duration={1200}>
            <button className="btn px-8 py-3 h-12 bg-accent hover:bg-accent-dark border-none text-white rounded-lg font-semibold text-base transition-all hover:shadow-lg">
              GET STARTED
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

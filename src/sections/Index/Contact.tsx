// import React, { useEffect } from "react";
import Image from "next/image";
import left from "@/images/left-1.svg";
import right from "@/images/right-1.svg";
import Script from "next/script";
import Link from "next/link";

export default function Contact() {
  return (
    <>
      <Script src="https://unpkg.com/aos@2.3.1/dist/aos.js" />

      <div className="container mx-auto max-w-screen-xl px-4 py-16 md:py-20">
        <div className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-2">
            Get In Touch
          </h1>
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Reach out to us using any of the methods below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Location Card */}
          <div
            className="bg-white rounded-xl border border-neutral-border p-6 hover:shadow-lg transition-shadow"
            data-aos="fade-up"
            data-aos-duration="200"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M11.262 22.134S4 16.018 4 10a8 8 0 1 1 16 0c0 6.018-7.262 12.134-7.262 12.134c-.404.372-1.069.368-1.476 0M12 13.5a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary mb-2">Location</h3>
                <Link href="https://maps.app.goo.gl/o5rGZGF2Pwg75DuR6" target="_blank" className="text-gray-600 hover:text-accent transition-colors">
                  Selaru Building, Faculty of Applied Science 1st Floor, COE Smart EV
                </Link>
              </div>
            </div>
          </div>

          {/* Phone Card */}
          <div
            className="bg-white rounded-xl border border-neutral-border p-6 hover:shadow-lg transition-shadow"
            data-aos="fade-up"
            data-aos-duration="400"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24c1.12.37 2.33.57 3.57.57c.55 0 1 .45 1 1V20c0 .55-.45 1-1 1c-9.39 0-17-7.61-17-17c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1c0 1.25.2 2.45.57 3.57c.11.35.03.74-.25 1.02z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary mb-2">Call Us</h3>
                <Link href="https://wa.me/+6285320231141" className="text-gray-600 hover:text-accent transition-colors">
                  +62 853-2023-1141<br/>(Roni Riandi)
                </Link>
              </div>
            </div>
          </div>

          {/* Email Card */}
          <div
            className="bg-white rounded-xl border border-neutral-border p-6 hover:shadow-lg transition-shadow"
            data-aos="fade-up"
            data-aos-duration="600"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 7.535V17a3 3 0 0 1-2.824 2.995L19 20H5a3 3 0 0 1-2.995-2.824L2 17V7.535l9.445 6.297l.116.066a1 1 0 0 0 .878 0l.116-.066z" />
                  <path d="M19 4c1.08 0 2.027.57 2.555 1.427L12 11.797l-9.555-6.37a3 3 0 0 1 2.354-1.42L5 4z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary mb-2">Email Us</h3>
                <Link href="mailto:torsiev.id@gmail.com" className="text-gray-600 hover:text-accent transition-colors">
                  torsiev.id@gmail.com
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div data-aos="fade-up" data-aos-duration="800" className="rounded-xl overflow-hidden shadow-lg border border-neutral-border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.304369662571!2d107.63004257481983!3d-6.973371868282246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e9afad6fa06f%3A0xd4fc2f579a78668a!2sFakultas%20Ilmu%20Terapan%20Universitas%20Telkom!5e0!3m2!1sid!2sid!4v1730269657713!5m2!1sid!2sid"
            width="100%"
            height="450"
            className="border-none"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </>
  );
}

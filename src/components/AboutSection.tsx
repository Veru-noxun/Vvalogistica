"use client";

import { useState } from "react";

const DRIVE_FILE_ID = "1zOuWO--TGFX6AhVDjUCtqEhDzCEjJKOW";
const IMAGE_SOURCES = [
  `https://drive.google.com/thumbnail?id=${DRIVE_FILE_ID}&sz=w1200`,
  `https://lh3.googleusercontent.com/d/${DRIVE_FILE_ID}`,
  `https://drive.usercontent.google.com/download?id=${DRIVE_FILE_ID}&export=view`,
  `https://drive.google.com/uc?export=view&id=${DRIVE_FILE_ID}`,
];

export function AboutSection() {
  const [sourceIndex, setSourceIndex] = useState(0);

  return (
    <section id="nosotros" className="relative w-full py-10 sm:py-14">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <div className="w-full rounded-3xl border border-[#651884]/80 bg-[#000000]/92 p-7 shadow-[0_10px_45px_rgba(101,24,132,0.35)] backdrop-blur-md sm:p-10 lg:p-12">
          <div className="grid w-full items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold tracking-[0.18em] text-[#FF8B00] uppercase sm:text-sm">
                NOSOTROS · VVA LOGISTICS SRL
              </span>
              <h2 className="font-serif-display mt-3 text-4xl leading-tight font-bold text-white sm:text-5xl lg:text-6xl">
                Un aliado estratégico en logística y comercio exterior
              </h2>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#651884]/70 bg-[#000000]">
                {sourceIndex < IMAGE_SOURCES.length ? (
                  <img
                    src={IMAGE_SOURCES[sourceIndex]}
                    alt="Un aliado estratégico en logística y comercio exterior"
                    referrerPolicy="no-referrer"
                    className="h-72 w-full object-cover sm:h-80 lg:h-96"
                    onError={() => setSourceIndex((prev) => prev + 1)}
                  />
                ) : (
                  <iframe
                    src={`https://drive.google.com/file/d/${DRIVE_FILE_ID}/preview`}
                    title="Un aliado estratégico en logística y comercio exterior"
                    className="h-72 w-full border-0 sm:h-80 lg:h-96"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
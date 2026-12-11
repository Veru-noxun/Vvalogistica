"use client";

export function AboutSection() {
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
                <img
                  src="https://scontent.flpb3-1.fna.fbcdn.net/v/t39.30808-6/527717427_559636557232977_1645018003687166314_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=5MHI-nfPFykQ7kNvwFY1Pqv&_nc_oc=Adop3wsps8U4P78uUKLqnGtWNXuuBYe4Hc9oumCyPu392ilEIlGnTtvRjfmOx-TVJFw&_nc_zt=23&_nc_ht=scontent.flpb3-1.fna&_nc_gid=kWfi0M0eUQ2ADUwA8a2sVw&_nc_ss=7b3a8&oh=00_AQWtJxi0KLLn8Jb6VS9WBpN4KSvi1cJu8WgzTcgvSAF3Ag&oe=6B2212A8"
                  alt="Un aliado estratégico en logística y comercio exterior"
                  className="h-72 w-full object-cover sm:h-80 lg:h-96"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
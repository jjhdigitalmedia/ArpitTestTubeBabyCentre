"use client";

import Image from "next/image";

interface TeamMember {
  id: number;
  img: string;
  title: string;
  desc: string;
  role: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    img: "/DrVandanaPic.jpg",
    title: "Dr. Vandana Bansal",
    desc: "MS, D.Phil (Gold Medalist), DGO, FCGP",
    role: "Infertility & IVF Specialist",
  },
  {
    id: 2,
    img: "/images/IVFTeamPic/DrArpitPic.png",
    title: "Dr. Arpit Bansal",
    desc: "MBBS, MS, FMAS, FCS",
    role: "Laparoscopic Surgeon",
  },
  {
    id: 3,
    img: "/images/IVFTeamPic/MrsMamtaPic.jpg",
    title: "Mrs. Mamta Tiwari",
    desc: "M.Sc. (Medical Microbiology)",
    role: "IVF Laboratory",
  },
  {
    id: 4,
    img: "/images/IVFTeamPic/DrAnjulaPic.png",
    title: "Dr. Anjula Sahai",
    desc: "MBBS, DGO, FCPS",
    role: "Senior Gynaecologist",
  },
  {
    id: 5,
    img: "/images/IVFTeamPic/DrSakshiPic.jpg",
    title: "Dr. Sakshi Bansal",
    desc: "MBBS, MD (Paediatrics)",
    role: "Paediatrician",
  },
  {
    id: 6,
    img: "/images/IVFTeamPic/DrHarshitPic.jpg",
    title: "Dr. Harshit Bansal",
    desc: "MBBS, MD Radio Diagnosis (UCMS)",
    role: "Radiologist",
  },
  {
    id: 7,
    img: "/images/IVFTeamPic/DrShipraPic.jpg",
    title: "Dr. Shipra Verma",
    desc: "MD, CGO, OBS & Gynae",
    role: "Gynaecologist",
  },
];

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="ivf-team-card">
      <div className="ivf-team-image">
        <Image
          src={member.img}
          alt={member.title}
          fill
          sizes="(max-width: 480px) 78vw, (max-width: 768px) 290px, 320px"
          draggable={false}
          className="object-cover object-center transition-transform duration-500 hover:scale-105"
        />
      </div>

      <div className="px-4 pb-5 pt-5 sm:px-5">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-rose-800 sm:text-xs">
          {member.role}
        </p>

        <h3 className="text-xl font-semibold leading-tight text-gray-900 sm:text-2xl">
          {member.title}
        </h3>

        <p className="mt-3 min-h-12 text-sm leading-6 text-gray-500">
          {member.desc}
        </p>

        <div className="mt-5 flex items-center gap-2">
          <span className="h-[2px] w-8 rounded-full bg-rose-800" />
          <span className="text-[11px] font-medium text-gray-400 sm:text-xs">
            Arpit Test Tube Baby Centre
          </span>
        </div>
      </div>
    </article>
  );
}

export default function IVFTeamHome() {
  return (
    <section className="ivf-team-section relative w-full overflow-x-clip bg-rose-900 py-14 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-rose-800/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-black/25 blur-3xl"
      />

      <div className="relative z-10">
        {/* Section Heading */}
        <div className="mb-10 px-5 text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-rose-200 sm:text-sm">
            Expertise with compassion
          </p>

          <h2 className="text-3xl font-semibold tracking-wide text-white sm:text-4xl md:text-5xl">
            Our IVF <span className="text-rose-100">Team</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-rose-300" />

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-rose-100/80 sm:text-base sm:leading-8">
            A dedicated team of experienced specialists and healthcare
            professionals working together to support every step of your
            fertility journey with expertise, compassion and care.
          </p>
        </div>

        {/* Moving Cards */}
        <div className="ivf-marquee-viewport w-full min-w-0">
          <div className="ivf-marquee-track">
            <div className="ivf-marquee-group">
              {teamMembers.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>

            <div className="ivf-marquee-group" aria-hidden="true">
              {teamMembers.map((member) => (
                <TeamCard key={`duplicate-${member.id}`} member={member} />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 px-5 text-center sm:mt-14">
          <p className="text-xs tracking-wide text-rose-100/70 sm:text-sm">
            Dedicated to your health, your family and your future.
          </p>
        </div>
      </div>

      <style>{`
        .ivf-team-section {
          max-width: 100%;
          isolation: isolate;
        }

        .ivf-marquee-viewport {
          overflow: hidden;
          overflow: clip;
          contain: layout paint;
        }

        .ivf-marquee-track {
          display: flex;
          width: max-content;
          max-width: none;
          animation: ivf-team-scroll 42s linear infinite;
          will-change: transform;
          transform: translate3d(0, 0, 0);
        }

        .ivf-marquee-group {
          display: flex;
          flex: 0 0 auto;
          align-items: stretch;
          gap: 20px;
          padding-right: 20px;
        }

        .ivf-team-card {
          width: 290px;
          flex: 0 0 290px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.55);
          border-radius: 18px;
          background: #fff;
          box-shadow: 0 18px 42px rgba(0, 0, 0, 0.16);
        }

        .ivf-team-image {
          position: relative;
          height: 250px;
          margin: 5px 5px 0;
          overflow: hidden;
          border-radius: 13px;
          background: #f3f4f6;
        }

        .ivf-marquee-viewport:hover .ivf-marquee-track,
        .ivf-marquee-viewport:focus-within .ivf-marquee-track {
          animation-play-state: paused;
        }

        @keyframes ivf-team-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (min-width: 768px) {
          .ivf-team-card {
            width: 320px;
            flex-basis: 320px;
          }

          .ivf-team-image {
            height: 280px;
          }

          .ivf-marquee-group {
            gap: 28px;
            padding-right: 28px;
          }
        }

        @media (max-width: 767px) {
          .ivf-marquee-track {
            animation-duration: 34s;
          }

          .ivf-team-card {
            width: min(78vw, 290px);
            flex-basis: min(78vw, 290px);
          }

          .ivf-team-image {
            height: 230px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ivf-marquee-track {
            animation: none;
            transform: none;
          }

          .ivf-marquee-group[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

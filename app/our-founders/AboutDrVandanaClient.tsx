"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaLocationArrow,
} from "react-icons/fa";
import {
  FaUserDoctor,
  FaBullseye,
  FaChevronRight,
} from "react-icons/fa6";
import {
  GiVideoConference,
  GiPodiumWinner,
} from "react-icons/gi";
import { GrWorkshop } from "react-icons/gr";
import { MdCardMembership } from "react-icons/md";
import { LiaAwardSolid } from "react-icons/lia";
import {
  AiOutlineGlobal,
  AiOutlineProfile,
} from "react-icons/ai";
import AboutDrVandanaBansal from "./AboutDrVandanaBansal.jsx";

const navigation = [
  {
    title: "Introduction",
    value: "introduction",
    icon: FaUserDoctor,
  },
  {
    title: "Profile",
    value: "profile",
    icon: AiOutlineProfile,
  },
  {
    title: "Objectives",
    value: "objectives",
    icon: FaBullseye,
  },
  {
    title: "Researches",
    value: "research",
    icon: AiOutlineGlobal,
  },
  {
    title: "Major Achievements",
    value: "achievements",
    icon: GiPodiumWinner,
  },
  {
    title: "Awards",
    value: "awards",
    icon: LiaAwardSolid,
  },
  {
    title: "Membership",
    value: "membership",
    icon: MdCardMembership,
  },
  {
    title: "National Conference",
    value: "nationalconference",
    icon: GiVideoConference,
  },
  {
    title: "International Conference",
    value: "internationalconference",
    icon: GiVideoConference,
  },
  {
    title: "Workshops",
    value: "workshop",
    icon: GrWorkshop,
  },
  {
    title: "Other Achievements",
    value: "otherachievements",
    icon: GiPodiumWinner,
  },
  {
    title: "International Visits",
    value: "visits",
    icon: FaLocationArrow,
  },
];

const socialLinks = [
  {
    icon: FaInstagram,
    link: "https://www.instagram.com/drvandanabansal_gynaecologist/",
    label: "Instagram",
  },
  {
    icon: FaFacebook,
    link: "https://www.facebook.com/vandana.bansal.33",
    label: "Facebook",
  },
  {
    icon: FaYoutube,
    link: "https://www.youtube.com/@DrVandanaBansal",
    label: "YouTube",
  },
  {
    icon: FaLinkedinIn,
    link: "https://www.linkedin.com/in/dr-vandana-bansal-5916279b/",
    label: "LinkedIn",
  },
];

const AboutDrVandanaClient = () => {
  const [data, setData] = useState("introduction");

  const activeItem = navigation.find((item) => item.value === data);
  const ActiveIcon = activeItem?.icon || FaUserDoctor;

  return (
    <main className="min-h-screen bg-[#f8f7f8] pb-16">
      {/* Profile Section */}
      <section className="pt-8 md:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm md:rounded-3xl">
            <div className="h-2 w-full bg-rose-800" />

            <div className="grid items-center md:grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr]">
              {/* Profile Image */}
              <div className="flex justify-center p-6 md:p-8">
                <div className="relative w-full max-w-[260px]">
                  <div className="absolute -inset-2 rotate-3 rounded-2xl bg-rose-800" />

                  <Image
                    src="/images/PhotoDrVandana.jpeg"
                    alt="Dr. Vandana Bansal - Senior Gynaecologist and IVF Specialist"
                    width={520}
                    height={650}
                    priority
                    className="relative aspect-[4/5] w-full rounded-2xl object-cover object-top shadow-lg"
                  />

                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/95 px-3 py-2 text-center shadow-sm backdrop-blur-sm">
                    <p className="text-sm font-semibold text-rose-800">
                      Senior Gynaecologist
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      IVF & Infertility Specialist
                    </p>
                  </div>
                </div>
              </div>

              {/* Profile Information */}
              <div className="px-6 pb-7 text-center md:py-9 md:pl-4 md:pr-10 md:text-left">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-100 bg-rose-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-800">
                  <FaUserDoctor />
                  Meet Our Founder
                </span>

                <h1 className="mb-3 font-serif text-3xl font-semibold text-gray-900 md:text-4xl lg:text-5xl">
                  Dr. Vandana Bansal
                </h1>

                <p className="mb-5 text-sm font-medium text-rose-800 md:text-base">
                  MBBS, DGO, MS, D.Phil (Gold Medalist), FCGP
                </p>

                <div className="mb-5 flex flex-wrap justify-center gap-2 md:justify-start">
                  {[
                    "Senior Gynaecologist",
                    "Infertility & IVF Expert",
                    "Laparoscopic Surgeon",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-700 md:text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <p className="mb-6 text-justify text-sm leading-7 text-gray-600 md:text-[15px]">
                  Dr. Vandana Bansal is a renowned Senior Gynaecologist
                  and Obstetrician of Uttar Pradesh, with extensive
                  experience in women's healthcare, infertility and
                  advanced laparoscopic and hysteroscopic surgery.
                  She is the Director of Jeevan Jyoti Hospital and
                  Arpit Test Tube Baby Centre, Prayagraj.
                </p>

                {/* Social Links */}
                <div className="flex items-center justify-center gap-3 md:justify-start">
                  {socialLinks.map((social) => {
                    const SocialIcon = social.icon;

                    return (
                      <a
                        key={social.label}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-800 transition-all duration-300 hover:bg-rose-800 hover:text-white"
                      >
                        <SocialIcon size={17} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Details Section */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 md:mt-12">
        <div className="mb-7">
          <span className="text-xs font-semibold uppercase tracking-[3px] text-rose-800">
            Explore Her Journey
          </span>

          <h2 className="mt-2 font-serif text-2xl font-semibold text-gray-900 md:text-3xl">
            Professional Profile & Achievements
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Explore professional experience, accomplishments,
            recognitions and contributions.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr] lg:gap-8">
          {/* Sidebar Navigation */}
          <aside className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-24">
            <div className="bg-rose-800 px-5 py-4 text-white">
              <h3 className="text-base font-semibold">Explore Profile</h3>
              <p className="mt-1 text-xs text-rose-100">
                Select a section to learn more
              </p>
            </div>

            <nav
              aria-label="Dr. Vandana Bansal profile sections"
              className="scrollbar-hide flex gap-1 overflow-x-auto p-2 lg:flex-col lg:overflow-visible"
            >
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = data === item.value;

                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setData(item.value)}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex w-auto flex-shrink-0 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 lg:w-full lg:flex-shrink ${
                      isActive
                        ? "border-rose-100 bg-rose-50 text-rose-800"
                        : "border-transparent text-gray-600 hover:bg-gray-50 hover:text-rose-800"
                    }`}
                  >
                    <span className="flex items-center gap-3 whitespace-nowrap">
                      <Icon
                        className={`flex-shrink-0 text-lg ${
                          isActive
                            ? "text-rose-800"
                            : "text-gray-400 group-hover:text-rose-700"
                        }`}
                      />
                      {item.title}
                    </span>

                    <FaChevronRight
                      className={`hidden text-xs lg:block ${
                        isActive ? "text-rose-800" : "text-gray-300"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Dynamic Content */}
          <div className="min-h-[400px] min-w-0 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-800">
                <ActiveIcon size={21} />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 md:text-xl">
                  {activeItem?.title || "Introduction"}
                </h3>
                <p className="mt-1 text-xs text-gray-400">
                  Dr. Vandana Bansal
                </p>
              </div>
            </div>

            <div className="w-full">
              <AboutDrVandanaBansal data={data} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutDrVandanaClient;

import type { Metadata } from "next";
import Link from "next/link";
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiHeart,
  FiActivity,
  FiUsers,
  FiTrendingUp,
  FiShield,
} from "react-icons/fi";

export const metadata: Metadata = {
  title:
    "IVF Success Rate & Factors Affecting IVF | Arpit Test Tube Baby Centre",
  description:
    "Understand the factors that influence IVF success, including age, ovarian reserve, embryo quality, sperm health and individual fertility conditions at Arpit Test Tube Baby Centre, Prayagraj.",
  keywords: [
    "IVF success rate",
    "factors affecting IVF success",
    "IVF treatment Prayagraj",
    "fertility treatment",
    "Arpit Test Tube Baby Centre",
  ],
  openGraph: {
    title: "Understanding IVF Success Rates",
    description:
      "Learn about the important factors that influence IVF treatment outcomes.",
  },
};

const successes = [
  {
    number: "01",
    title: "Age",
    icon: FiCalendar,
    data: "Age is one of the most significant factors affecting IVF outcomes. Generally, younger women have better chances of success, as egg quality and quantity tend to decline with increasing age.",
  },
  {
    number: "02",
    title: "Cause of Infertility",
    icon: FiActivity,
    data: "The underlying cause of infertility, whether related to the woman's reproductive system, the man's reproductive system, or both partners, can influence IVF outcomes.",
  },
  {
    number: "03",
    title: "Ovarian Reserve",
    icon: FiHeart,
    data: "The quality and quantity of a woman's eggs, commonly assessed through ovarian reserve tests, can influence the response to treatment and the chances of success.",
  },
  {
    number: "04",
    title: "Response to Ovarian Stimulation",
    icon: FiTrendingUp,
    data: "A woman's response to ovarian stimulation medications can influence the number of eggs retrieved. The treatment protocol is adjusted according to individual response.",
  },
  {
    number: "05",
    title: "Semen Quality",
    icon: FiUsers,
    data: "Sperm count, motility and morphology play an important role in fertilisation and embryo development. Male fertility factors are evaluated as part of the treatment plan.",
  },
  {
    number: "06",
    title: "Embryo Quality",
    icon: FiActivity,
    data: "Embryo development, morphology and developmental stage are important factors considered during IVF. Embryo quality can influence implantation and pregnancy outcomes.",
  },
  {
    number: "07",
    title: "Previous IVF Attempts",
    icon: FiActivity,
    data: "Previous IVF treatment history, including ovarian response, fertilisation, embryo development and implantation, can help specialists plan and individualise future treatment.",
  },
  {
    number: "08",
    title: "Lifestyle Factors",
    icon: FiHeart,
    data: "Smoking, alcohol consumption, obesity, nutrition, sleep and other lifestyle factors may influence reproductive health. Healthy lifestyle habits can support overall fertility care.",
  },
  {
    number: "09",
    title: "Reproductive Health Conditions",
    icon: FiShield,
    data: "Conditions such as endometriosis, polycystic ovary syndrome (PCOS), uterine abnormalities and other reproductive health concerns may affect treatment planning and outcomes.",
  },
  {
    number: "10",
    title: "Clinic and Laboratory Factors",
    icon: FiShield,
    data: "The experience of the medical team, laboratory standards, embryology expertise, equipment and treatment protocols all contribute to the quality of IVF care.",
  },
];

export default function page() {
  return (
    <main className="ivf-success-page overflow-hidden bg-white text-gray-700">
      {/* Hero Section */}
      <section className="relative bg-[#fff6f8] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-800 md:text-sm">
                <span className="h-[2px] w-8 bg-rose-900" />
                Understanding IVF Outcomes
              </span>

              <h1 className="mb-6 font-asap text-4xl font-bold leading-tight text-gray-900 md:text-5xl xl:text-6xl">
                Understanding
                <span className="block text-rose-800">
                  IVF Success Rates
                </span>
              </h1>

              <p className="mb-5 text-base leading-8 text-gray-600 md:text-lg">
                Every fertility journey is different. IVF outcomes depend on
                several medical, biological and individual factors.
                Understanding these factors can help couples make informed
                decisions about their treatment.
              </p>

              <p className="text-sm leading-7 text-gray-600 md:text-base">
                At Arpit Test Tube Baby Centre, we focus on individualised
                fertility care, evidence-based treatment planning and
                continuous improvement in reproductive technologies.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-3 rounded-lg bg-rose-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-rose-900"
                >
                  Book an Appointment
                  <FiArrowRight />
                </Link>
              </div>
            </div>

            {/* Visual Panel */}
            <div className="relative">
              <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-rose-200/50" />

              <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-rose-800 p-7 text-white md:min-h-[430px] md:p-10">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
                <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/5" />

                <div className="relative z-10">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-200">
                    Arpit Test Tube Baby Centre
                  </span>

                  <h2 className="mt-5 font-asap text-3xl font-bold leading-tight md:text-4xl">
                    27 Years of Experience in Fertility Care
                  </h2>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-rose-100 md:text-base">
                    Supporting couples through their fertility journey with
                    experience, personalised care and advanced reproductive
                    technologies.
                  </p>
                </div>

                <div className="relative z-10 mt-10 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                    <FiHeart size={24} className="mb-3 text-rose-200" />
                    <p className="text-sm font-semibold">Personalised Care</p>
                    <p className="mt-1 text-xs text-rose-100">
                      Individual treatment planning
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                    <FiHeart size={24} className="mb-3 text-rose-200" />
                    <p className="text-sm font-semibold">
                      Advanced Technology
                    </p>
                    <p className="mt-1 text-xs text-rose-100">
                      Modern fertility procedures
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-5xl px-5 py-14 text-center md:px-8 md:py-16">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-800 md:text-sm">
          Know What Matters
        </span>

        <h2 className="mb-5 mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
          Factors That Influence IVF Success
        </h2>

        <p className="mx-auto max-w-3xl text-sm leading-8 text-gray-600 md:text-base">
          IVF success is not determined by a single factor. A combination of
          age, reproductive health, egg and sperm quality, embryo development
          and clinical care can influence treatment outcomes.
        </p>
      </section>

      {/* Factors Grid */}
      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-20">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {successes.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_5px_25px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-rose-200 hover:shadow-[0_12px_35px_rgba(157,23,77,0.09)] md:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-xl text-rose-800 transition-colors group-hover:bg-rose-800 group-hover:text-white">
                    <Icon />
                  </div>

                  <div className="flex-1">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="text-xs font-bold tracking-widest text-rose-800">
                        {item.number}
                      </span>
                      <div className="h-px flex-1 bg-gray-100" />
                    </div>

                    <h3 className="mb-3 text-lg font-bold text-gray-900 transition-colors group-hover:text-rose-800 md:text-xl">
                      {item.title}
                    </h3>

                    <p className="text-sm leading-7 text-gray-600 md:text-base">
                      {item.data}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Important Information */}
      <section className="bg-[#fff6f8] py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[auto_1fr] md:gap-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-800 text-2xl text-white">
              <FiCheckCircle />
            </div>

            <div>
              <h2 className="mb-4 text-2xl font-bold text-gray-900 md:text-3xl">
                Is IVF Success the Same for Everyone?
              </h2>

              <p className="mb-4 leading-8 text-gray-600">
                No. IVF success rates vary from one individual and couple to
                another. Age, diagnosis, treatment history, embryo development
                and other clinical factors all play a role.
              </p>

              <p className="leading-8 text-gray-600">
                A fertility specialist can assess your medical history and
                investigations to discuss realistic expectations and the most
                suitable treatment approach for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-100 py-14 md:py-16">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-800 md:text-sm">
            Your Journey Matters
          </span>

          <h2 className="mb-5 mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Every Fertility Journey Deserves Individual Attention
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-8 text-gray-600 md:text-base">
            Understanding your fertility health is the first step towards
            making informed decisions. Consult a fertility specialist to
            understand your options and treatment plan.
          </p>

          <Link
            href="/book-appointment"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-7 py-3 font-bold text-rose-800 transition-colors hover:bg-rose-50"
          >
            Book an Appointment
            <FiArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
}

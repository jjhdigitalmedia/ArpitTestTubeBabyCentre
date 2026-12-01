import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const heroImages = {
  consultation:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
  family:
    "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85",
  care:
    "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85",
};

const trustPoints = [
  "Personalised fertility care",
  "Advanced reproductive technology",
  "Support at every step",
];

export default function HomeHero() {
  return (
    <main className="overflow-hidden w-full bg-[#fffafb] text-[#30242b]">
      <section className="relative isolate">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 -z-10 h-80 w-80 rounded-full bg-[#f7dce7]/55 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#f4e8ed] blur-3xl" />

        <div className="mx-auto grid min-h-[680px] max-w-[1380px] items-center gap-12 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8 lg:px-12 xl:px-16">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#efd5df] bg-white/85 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9d174d] shadow-sm sm:text-sm">
              <Sparkles size={15} />
              Your journey to parenthood starts here
            </div>

            <h1 className="max-w-[720px] text-[2.65rem] font-semibold leading-[1.12] tracking-[-0.045em] text-[#3a2430] sm:text-5xl md:text-6xl xl:text-[4.25rem]">
              Hope, care &amp; science
              <span className="mt-1 block font-serif font-medium italic text-[#9d174d]">
                come together.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#6e6268] sm:text-lg sm:leading-9">
              Every family begins with a dream. At Arpit Test Tube Baby Centre,
              we combine experienced fertility care, advanced technology and
              compassionate guidance to help you take your next step with
              confidence.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/book-appointment" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#9d174d] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(157,23,77,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#831843] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9d174d]">
                Book a Consultation
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link href="/about" className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#e7cbd6] bg-white/80 px-7 py-3.5 text-sm font-semibold text-[#7d2348] transition hover:border-[#9d174d] hover:bg-[#fff4f8]">
                Explore Our Centre
              </Link>
            </div>

            <div className="mt-9 grid gap-3 border-t border-[#eadde2] pt-7 sm:grid-cols-3 sm:gap-4">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#5e5057]">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f8e8ef] text-[#9d174d]"><HeartHandshake size={18} /></span>
                Compassionate care
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#5e5057]">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f8e8ef] text-[#9d174d]"><Microscope size={18} /></span>
                Advanced technology
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#5e5057]">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f8e8ef] text-[#9d174d]"><ShieldCheck size={18} /></span>
                Ethical approach
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] pb-12 pt-3 sm:pb-14 lg:ml-auto lg:pt-8">
            <div aria-hidden="true" className="absolute right-[7%] top-0 h-28 w-28 rounded-full border border-[#e7b9ca] sm:h-36 sm:w-36" />
            <div aria-hidden="true" className="absolute bottom-7 left-0 h-36 w-36 rounded-full bg-[#f6e3eb] sm:h-48 sm:w-48" />

            <div className="relative ml-[8%] w-[82%] overflow-hidden rounded-[2rem] rounded-bl-[5.5rem] border-[7px] border-white shadow-[0_28px_70px_rgba(78,35,53,0.16)] sm:rounded-[2.5rem] sm:rounded-bl-[7rem] sm:border-[10px]">
              <Image
                src='./images/gallery11.png'
                alt="Doctor discussing care with a patient"
                width={1000}
                height={1150}
                priority
                unoptimized
                className="h-[340px] w-full object-cover sm:h-[450px] lg:h-[490px]"
                sizes="(max-width: 768px) 82vw, 520px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3d1c2c]/35 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-7 sm:left-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Care that understands</p>
                <p className="mt-1 max-w-xs text-xl font-semibold leading-snug sm:text-2xl">Your story. Your hopes. Your journey.</p>
              </div>
            </div>

            <div className="absolute right-0 top-[13%] w-[34%] rotate-3 overflow-hidden rounded-[1.4rem] border-[6px] border-white shadow-[0_18px_45px_rgba(78,35,53,0.18)] sm:right-[-1%] sm:w-[36%] sm:rounded-[1.8rem] sm:border-[8px]">
              <Image src='./images/IVFLabE.jpg' alt="Healthcare professional providing attentive care" width={600} height={700} unoptimized className="h-[135px] w-full object-cover sm:h-[180px] md:h-[205px]" sizes="(max-width: 768px) 34vw, 230px" />
            </div>

            <div className="absolute bottom-0 left-0 w-[43%] -rotate-3 overflow-hidden rounded-[1.5rem] border-[6px] border-white shadow-[0_18px_45px_rgba(78,35,53,0.18)] sm:bottom-1 sm:w-[42%] sm:rounded-[2rem] sm:border-[8px]">
              <Image src='./DrVandanaPic.jpg' alt="Parents sharing a joyful family moment" width={700} height={520} unoptimized className="h-[145px] w-full object-cover sm:h-[190px] md:h-[210px]" sizes="(max-width: 768px) 43vw, 270px" />
            </div>

            <div className="absolute bottom-5 right-0 flex items-center gap-3 rounded-2xl border border-[#f0e2e8] bg-white px-4 py-3 shadow-[0_14px_40px_rgba(78,35,53,0.13)] sm:bottom-8 sm:right-[-1%] sm:gap-4 sm:px-5 sm:py-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f9eaf0] text-[#9d174d] sm:size-12"><CalendarDays size={22} /></div>
              <div>
                <p className="text-lg font-bold leading-none text-[#76213f] sm:text-xl">Since 1999</p>
                <p className="mt-1 text-[11px] font-medium text-[#81737a] sm:text-xs">A legacy of fertility care</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#f0e4e9] bg-rose-900">
          <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 text-center text-xs font-semibold tracking-wide text-white sm:gap-x-12 sm:px-8 sm:text-sm lg:px-12">
            {trustPoints.map((point) => (
              <span key={point} className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-white" />
                {point}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

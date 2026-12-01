import Image from "next/image";
import Hero from "./Components/Hero";
import About from "./Components/About";
import IVFTeamHome from "./Components/IVFTeamHome";
import Treatements from "./Components/Treatments";
import BookAppointmentHome from "./Components/BookAppointmentHome";
import Faq from "./Components/Faq";
import Youtube from "./Components/Youtube";
import GoogleReviews from "./Components/GoogleReview";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert h-5 w-[100px]"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
      </main> */}
      <Hero/>
      <Treatements/>
      <About/>
      <IVFTeamHome/>
      <Youtube/>
      <GoogleReviews/>
      <BookAppointmentHome/>
      <Faq/>

    </div>
  );
}

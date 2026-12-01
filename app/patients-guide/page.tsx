
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  ClipboardList,
  FileText,
  HeartHandshake,
  MessageCircle,
  Microscope,
  ShieldCheck,
  Stethoscope,
  Users,
  CheckCircle2,
  HelpCircle,
  Clock3,
} from "lucide-react";

const journey = [
  {
    number: "01",
    icon: CalendarDays,
    title: "Book Your Appointment",
    description:
      "Begin your journey by scheduling a consultation with our fertility specialists. Choose a convenient appointment time for your visit.",
  },
  {
    number: "02",
    icon: Stethoscope,
    title: "Initial Consultation",
    description:
      "Discuss your medical history, fertility concerns, previous treatments and expectations with the specialist.",
  },
  {
    number: "03",
    icon: Microscope,
    title: "Fertility Assessment",
    description:
      "Your doctor may recommend relevant investigations to understand your individual fertility needs.",
  },
  {
    number: "04",
    icon: ClipboardList,
    title: "Personalised Treatment Plan",
    description:
      "Based on your assessment, the specialist will explain suitable treatment options, their process and expected next steps.",
  },
  {
    number: "05",
    icon: HeartHandshake,
    title: "Treatment & Follow-up",
    description:
      "Your care team will guide you through the treatment process, monitoring appointments and follow-up consultations.",
  },
];

const documents = [
  "Previous medical records and prescriptions",
  "Previous fertility investigation reports",
  "Ultrasound and blood test reports, if available",
  "Previous IVF or fertility treatment details",
  "Current medication and supplement details",
  "Valid identity proof",
];

const tips = [
  "Keep all previous medical reports organised.",
  "Make a note of your questions before the consultation.",
  "Share your complete medical and treatment history.",
  "Inform your doctor about all medicines and supplements.",
  "Avoid starting or stopping medication without medical advice.",
  "Discuss your concerns openly with your care team.",
];

const faqs = [
  {
    question: "When should we consult a fertility specialist?",
    answer:
      "If you have concerns about conception or have been trying to conceive without success, you can consult a fertility specialist. The appropriate time for evaluation depends on factors such as age, medical history and individual circumstances.",
  },
  {
    question: "Should both partners visit for the first consultation?",
    answer:
      "Ideally, both partners should attend the initial consultation. Fertility evaluation may involve understanding the health and medical history of both partners.",
  },
  {
    question: "Do we need to bring previous medical reports?",
    answer:
      "Yes. Bring any previous investigations, prescriptions, ultrasound reports and treatment records. These can help the doctor understand your medical history.",
  },
  {
    question: "Is IVF the only treatment option?",
    answer:
      "No. IVF is one of several fertility treatment options. The appropriate approach depends on the cause of infertility and the assessment of both partners.",
  },
  {
    question: "How long does fertility treatment take?",
    answer:
      "The duration varies depending on the diagnosis, treatment approach, investigations and individual response. Your specialist can explain the expected timeline for your specific case.",
  },
  {
    question: "Can we discuss treatment costs before starting?",
    answer:
      "Yes. You can ask the care team for a detailed explanation of the estimated treatment costs, investigations, medicines and any additional expenses before proceeding.",
  },
];

export default function PatientsGuidePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-gray-800">

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#3d1029] text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-rose-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-pink-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">

          {/* Hero Content */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-rose-200">
              <HeartHandshake size={15} />
              We Are Here For You
            </span>

            <h1 className="mt-7 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your Guide to a
              <span className="block text-rose-300">
                Journey of Parenthood
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-rose-50/80 sm:text-base">
              Every fertility journey is different. Find helpful information
              about consultations, fertility assessments, treatment planning
              and what to expect at Arpit Test Tube Baby Centre.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#3d1029] transition hover:bg-rose-100"
              >
                Book an Appointment
                <ArrowRight size={17} />
              </Link>

              <a
                href="#patient-journey"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Patient Guide
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rotate-3 rounded-[2rem] border border-white/10" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d"
                alt="Doctor consulting a patient"
                width={900}
                height={1100}
                unoptimized
                priority
                className="h-[420px] w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#3d1029] via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-7 text-white sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-200">
                  Compassionate Care
                </p>

                <h2 className="mt-3 text-2xl font-semibold leading-snug sm:text-3xl">
                  Every Patient Deserves Understanding & Support.
                </h2>

                <p className="mt-3 text-sm leading-6 text-white/80">
                  Your concerns matter. Our team is here to guide you at every step.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:grid-cols-4 sm:p-5">
          {[
            { label: "Patient Journey", href: "#patient-journey", icon: Users },
            { label: "Documents", href: "#documents", icon: FileText },
            { label: "Helpful Tips", href: "#helpful-tips", icon: ShieldCheck },
            { label: "FAQs", href: "#faqs", icon: HelpCircle },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-rose-50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
                <item.icon size={20} />
              </span>
              <span className="text-xs font-semibold text-gray-700 sm:text-sm">
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Patient Journey */}
      <section
        id="patient-journey"
        className="scroll-mt-20 mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
            Your Roadmap
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Understanding Your Patient Journey
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
            Knowing what comes next can make your experience more comfortable.
            Here is a general overview of the fertility care journey.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {journey.map((step) => (
            <div
              key={step.number}
              className="group relative rounded-2xl border border-gray-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-light text-rose-200">
                  {step.number}
                </span>

                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-700 transition group-hover:bg-rose-700 group-hover:text-white">
                  <step.icon size={23} />
                </span>
              </div>

              <h3 className="mt-7 text-lg font-semibold text-gray-900">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* First Consultation */}
      <section className="bg-[#faf7f8]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-24">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
              Before Your Visit
            </p>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
              Make Your First Consultation More Meaningful
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              Your first consultation is an opportunity to share your concerns,
              understand possible reasons for fertility challenges and discuss
              the next steps with your specialist.
            </p>

            {/* Consultation Image */}
            <div className="relative mt-8 overflow-hidden rounded-2xl shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1511895426328-dc8714191300"
                alt="Couple spending time together"
                width={900}
                height={600}
                unoptimized
                className="h-64 w-full object-cover sm:h-80"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

              <p className="absolute bottom-5 left-5 max-w-sm text-lg font-semibold text-white">
                Your journey deserves care, patience and the right guidance.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {[
                "Discuss your medical and reproductive history.",
                "Share how long you have been trying to conceive.",
                "Mention any previous pregnancies or treatments.",
                "Ask about recommended investigations and next steps.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-rose-700"
                    size={19}
                  />
                  <p className="text-sm leading-6 text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Questions Card */}
          <div className="rounded-3xl border border-rose-100 bg-white p-7 shadow-sm sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-700">
              <MessageCircle size={27} />
            </div>

            <h3 className="mt-6 text-2xl font-semibold text-gray-900">
              Questions Worth Asking
            </h3>

            <p className="mt-2 text-sm leading-7 text-gray-500">
              Consider discussing these questions with your fertility specialist.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "What could be affecting our fertility?",
                "Which investigations do we need?",
                "What treatment options are suitable for us?",
                "What are the possible benefits and risks?",
                "What will the treatment involve?",
              ].map((question, index) => (
                <div
                  key={question}
                  className="flex items-start gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-50 text-xs font-semibold text-rose-700">
                    {index + 1}
                  </span>

                  <p className="pt-1 text-sm leading-6 text-gray-700">
                    {question}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section
        id="documents"
        className="scroll-mt-20 mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24"
      >
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
              Be Prepared
            </p>

            <h2 className="mt-3 text-3xl font-semibold text-gray-900 sm:text-4xl">
              Documents to Bring
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-500">
              Having your previous medical information available can help
              your doctor understand your history and plan the evaluation.
            </p>

            <div className="mt-8 flex items-center gap-3 rounded-xl bg-rose-50 p-4">
              <FileText className="shrink-0 text-rose-700" size={23} />
              <p className="text-sm leading-6 text-rose-900">
                Do not worry if you do not have all these documents. Bring
                whatever records are available.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-lg font-semibold text-gray-900">
              Your Visit Checklist
            </h3>

            <div className="mt-6 space-y-5">
              {documents.map((document) => (
                <div key={document} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-rose-700"
                  />
                  <p className="text-sm leading-6 text-gray-600">{document}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Helpful Tips */}
      <section
        id="helpful-tips"
        className="scroll-mt-20 bg-[#3d1029] text-white"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">
              A Few Things to Remember
            </p>

            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Small Steps That Make a Difference
            </h2>

            <p className="mt-5 text-sm leading-7 text-rose-100/70">
              A little preparation and open communication can help you
              participate more confidently in your care.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tips.map((tip, index) => (
              <div
                key={tip}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-300/15 text-sm font-semibold text-rose-200">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="pt-1 text-sm leading-7 text-rose-50/90">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section
        id="faqs"
        className="scroll-mt-20 mx-auto max-w-4xl px-5 py-20 sm:px-8 md:py-24"
      >
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">
            Patient Support
          </p>

          <h2 className="mt-3 text-3xl font-semibold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-500">
            Answers to some common questions before beginning your fertility journey.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-gray-200 bg-white p-5 transition open:border-rose-200 open:bg-rose-50/30 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                <span className="flex items-start gap-3 text-sm font-semibold leading-6 text-gray-800 sm:text-base">
                  <span className="text-rose-700">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  {faq.question}
                </span>

                <span className="shrink-0 text-rose-700 transition group-open:rotate-45">
                  <span className="text-2xl leading-none">+</span>
                </span>
              </summary>

              <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-7 text-gray-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 pb-20 sm:px-8 md:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-rose-50 px-6 py-14 text-center sm:px-12 sm:py-16">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-rose-200/40 blur-3xl" />
          <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-pink-200/40 blur-3xl" />

          <div className="relative">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-rose-700 shadow-sm">
              <HeartHandshake size={27} />
            </span>

            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
              Every Journey Begins With a Conversation
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600">
              Take the first step towards understanding your fertility options.
              Schedule a consultation with our team.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-rose-800 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-rose-900/10 transition hover:bg-rose-900"
            >
              Schedule Your Consultation
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

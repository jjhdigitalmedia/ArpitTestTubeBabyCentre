'use client'

import Link from "next/link";

const benefits = [
  {
    title: "Uses Your Own Blood",
    description:
      "PRP is prepared from a sample of the patient's own blood and concentrated in a laboratory before use.",
  },
  {
    title: "Being Studied in Fertility Care",
    description:
      "Researchers are studying whether PRP may influence the endometrial environment or ovarian response in selected patients.",
  },
  {
    title: "Individualised Assessment",
    description:
      "A fertility specialist can review the underlying diagnosis, previous treatment history and available alternatives before discussing PRP.",
  },
  {
    title: "A Potential Add-on, Not a Guarantee",
    description:
      "PRP is being investigated as an additional procedure; it does not replace established fertility evaluation or treatment.",
  },
];

const candidates = [
  "Women with persistently thin endometrium despite appropriate treatment, after specialist assessment.",
  "Selected patients with repeated implantation failure, after other relevant causes have been evaluated.",
  "Women with diminished ovarian reserve or poor ovarian response who want to discuss investigational options.",
  "Patients whose fertility specialist believes a detailed review of the available evidence and risks is appropriate.",
];

const steps = [
  {
    number: "01",
    title: "Fertility Consultation",
    description:
      "The specialist reviews your medical history, fertility investigations, previous IVF cycles and treatment goals.",
  },
  {
    number: "02",
    title: "Suitability and Counselling",
    description:
      "The possible rationale, uncertainty of benefit, alternatives, costs and procedure-related risks are discussed before any decision.",
  },
  {
    number: "03",
    title: "Blood Collection",
    description:
      "If the procedure is considered appropriate, a sample of the patient's blood is collected using sterile precautions.",
  },
  {
    number: "04",
    title: "PRP Preparation",
    description:
      "The blood sample is processed using a centrifugation protocol to separate and concentrate the platelet-rich plasma.",
  },
  {
    number: "05",
    title: "Planned Administration",
    description:
      "Depending on the clinical plan, PRP may be delivered into the uterine cavity or, in selected investigational protocols, into ovarian tissue.",
  },
  {
    number: "06",
    title: "Follow-up and Treatment Planning",
    description:
      "The specialist reviews the response and decides whether to proceed with, modify or avoid further fertility treatment.",
  },
];

const considerations = [
  {
    title: "Evidence Is Still Limited",
    description:
      "Studies have reported mixed findings. A reliable improvement in pregnancy or live-birth rates has not been established.",
  },
  {
    title: "Not a Proven Ovarian Rejuvenation Treatment",
    description:
      "PRP has not been shown to reliably restore ovarian reserve, reverse menopause or guarantee improved egg quality.",
  },
  {
    title: "Procedure-Related Risks",
    description:
      "Depending on the route used, possible risks include pain, bleeding and infection. Ovarian injections may involve additional procedural risks.",
  },
  {
    title: "Protocols Are Not Standardised",
    description:
      "Preparation methods, platelet concentrations, timing and administration techniques vary between studies and clinics.",
  },
  {
    title: "Additional Cost",
    description:
      "PRP may be offered as an additional procedure and may involve costs beyond standard fertility treatment.",
  },
  {
    title: "No Guaranteed Pregnancy",
    description:
      "PRP cannot guarantee implantation, pregnancy or live birth. Outcomes depend on several individual fertility factors.",
  },
];

const faqs = [
  {
    question: "What is PRP treatment for the endometrium and ovaries?",
    answer:
      "Platelet-rich plasma (PRP) is prepared from a patient's own blood. In fertility research, it has been studied for administration into the uterine cavity or ovarian tissue. Its role and effectiveness are still being evaluated.",
  },
  {
    question: "What is the purpose of endometrial PRP?",
    answer:
      "Endometrial PRP is being investigated in some patients with a persistently thin endometrium or repeated implantation failure. It has not been established as a routine treatment that reliably improves live-birth outcomes.",
  },
  {
    question: "Can ovarian PRP increase ovarian reserve?",
    answer:
      "Some studies have reported changes in ovarian reserve markers, but these findings do not establish that PRP restores ovarian reserve or consistently improves pregnancy and live-birth outcomes. It should be regarded as investigational.",
  },
  {
    question: "Who may be considered for PRP?",
    answer:
      "A specialist may discuss the available evidence with selected patients who have persistent thin endometrium, repeated implantation failure or diminished ovarian reserve. Suitability must be assessed individually; PRP is not appropriate for everyone.",
  },
  {
    question: "Is PRP made from my own blood?",
    answer:
      "Yes. Autologous PRP is prepared from a sample of the patient's own blood, which is processed to concentrate platelets. Sterile preparation and handling are essential.",
  },
  {
    question: "Is PRP treatment painful?",
    answer:
      "The level of discomfort depends on the route of administration and the individual procedure. The treating team should explain what to expect, including whether pain relief, sedation or anaesthesia may be required.",
  },
  {
    question: "Does PRP guarantee IVF success?",
    answer:
      "No. There is no established PRP success rate that can be applied to every patient, and it cannot guarantee implantation, pregnancy or live birth. Your specialist should discuss realistic expectations and alternatives.",
  },
  {
    question: "Is PRP a standard fertility treatment?",
    answer:
      "PRP for endometrial or ovarian use remains an area of ongoing research. Major fertility guidance and evidence reviews have highlighted limitations in the quality and consistency of available evidence. Ask your specialist whether it is appropriate in your circumstances.",
  },
  {
    question: "Can PRP replace IVF medication or other fertility treatments?",
    answer:
      "No. PRP should not be considered a replacement for established investigations or evidence-based fertility treatment. Any use should be discussed as a possible add-on, with its uncertainties and risks clearly explained.",
  },
];

const successFactors = [
  "The underlying cause of infertility and the patient's diagnosis.",
  "Endometrial condition and uterine health, where relevant.",
  "Ovarian reserve, age and response to fertility medication.",
  "Sperm factors and embryo development.",
  "The type of fertility treatment and the overall clinical plan.",
  "The limited and variable evidence available for PRP procedures.",
];

export default function PRPClient() {
  return (
    <main className="overflow-hidden bg-white text-gray-800">
      {/* Hero */}
      <section className="relative bg-[#fdf2f6]">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-rose-100/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:px-12">
          <div>
            <span className="inline-flex items-center rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-semibold text-pink-800">
              Advanced Fertility Care
            </span>
            <h1 className="mt-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              PRP Treatment for
              <span className="mt-1 block text-pink-800">
                Endometrium &amp; Ovaries
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
              Platelet-rich plasma (PRP) is prepared from a patient's own blood
              and is being studied as an additional approach in selected
              fertility situations. It has been explored for the uterine lining
              and ovarian tissue, but its benefits for pregnancy outcomes are
              not yet established.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 rounded-full bg-pink-800 px-7 py-3.5 font-semibold text-white shadow-lg shadow-pink-800/20 transition hover:bg-pink-900"
              >
                Book a Consultation <span aria-hidden="true">→</span>
              </Link>
              <a
                href="tel:+916390103002"
                className="inline-flex items-center rounded-full border border-pink-800 px-7 py-3.5 font-semibold text-pink-800 transition hover:bg-pink-50"
              >
                Call +91 6390103002
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <span className="font-bold text-pink-800">✓</span>
                Specialist Assessment
              </span>
              <span className="flex items-center gap-2">
                <span className="font-bold text-pink-800">✓</span>
                Individualised Counselling
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-pink-200/50 blur-xl" />
            <img
              src="/images/lab0.png"
              alt="Fertility laboratory at Arpit Test Tube Baby Centre"
              className="relative h-[320px] w-full rounded-[2rem] border-8 border-white object-cover shadow-2xl sm:h-[440px]"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 shadow-xl sm:left-8">
              <p className="font-bold text-gray-900">Informed Fertility Care</p>
              <p className="mt-1 text-sm text-gray-500">
                Understand the evidence, options and limitations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
            Understanding the Procedure
          </span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            What Is PRP Treatment?
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-600">
            Platelet-rich plasma is a concentration of platelets obtained by
            processing a sample of the patient's blood. Platelets contain
            growth factors and other signalling substances. In reproductive
            medicine, researchers are studying whether these substances may
            influence the endometrial environment or ovarian tissue.
          </p>
          <p className="mt-4 text-base leading-8 text-gray-600">
            Depending on the proposed procedure, PRP may be administered into
            the uterine cavity or directly into ovarian tissue. These are
            different procedures, and neither should be presented as a proven
            way to restore fertility. A fertility specialist should explain the
            evidence, alternatives and possible risks before treatment.
          </p>
        </div>
      </section>

      {/* Candidates */}
      <section className="bg-[#faf7f8] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Patient Assessment
            </span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              When Might PRP Be Discussed?
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              PRP is not suitable for every patient. A specialist may discuss
              the available evidence in selected situations after reviewing
              the full fertility history.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {candidates.map((item, index) => (
              <div
                key={item}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-lg"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-100 text-sm font-bold text-pink-800">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="leading-7 text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
            Two Areas of Research
          </span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Endometrial PRP and Ovarian PRP
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-pink-100 bg-[#fdf2f6] p-7 md:p-9">
            <span className="text-sm font-bold uppercase tracking-wider text-pink-800">
              01 · Uterine Lining
            </span>
            <h3 className="mt-3 text-2xl font-bold text-gray-900">
              Endometrial PRP
            </h3>
            <p className="mt-4 leading-8 text-gray-600">
              This approach involves placing prepared PRP into the uterine
              cavity. It has been studied in some patients with thin
              endometrium or repeated implantation failure. Research findings
              are mixed, and a dependable improvement in live-birth rates has
              not been demonstrated.
            </p>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-[#faf7f8] p-7 md:p-9">
            <span className="text-sm font-bold uppercase tracking-wider text-pink-800">
              02 · Ovarian Tissue
            </span>
            <h3 className="mt-3 text-2xl font-bold text-gray-900">
              Intraovarian PRP
            </h3>
            <p className="mt-4 leading-8 text-gray-600">
              This approach involves delivering PRP into ovarian tissue,
              generally using image guidance. It is being investigated in
              patients with diminished ovarian reserve or poor ovarian
              response. It remains investigational and has not been proven to
              restore ovarian reserve or reliably improve live-birth outcomes.
            </p>
          </article>
        </div>
      </section>

      {/* Procedure */}
      <section className="bg-[#fdf2f6] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Step-by-Step Overview
            </span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              How Is PRP Treatment Performed?
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              The exact protocol depends on the proposed route of administration
              and the patient's clinical circumstances.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-pink-100 bg-white p-7 shadow-sm transition hover:border-pink-300 hover:shadow-lg"
              >
                <span className="text-4xl font-bold text-pink-200">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Potential benefits */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
            Potential Areas of Interest
          </span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            What Is Being Studied?
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            These are potential areas of research, not guaranteed benefits or
            established treatment outcomes.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <article
              key={benefit.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-lg font-bold text-pink-800">
                0{index + 1}
              </div>
              <h3 className="mt-5 text-lg font-bold text-gray-900">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Limitations */}
      <section className="bg-[#faf7f8] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Important Information
            </span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Limitations and Risks of PRP
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Understanding uncertainty and possible risks is an essential
              part of making an informed treatment decision.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {considerations.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-lg font-bold text-pink-800">
                  !
                </span>
                <h3 className="mt-4 font-bold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="bg-gray-900 px-5 py-16 text-white sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-300">
              Realistic Expectations
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              What Influences Fertility Outcomes?
            </h2>
            <p className="mt-5 leading-8 text-gray-300">
              Fertility outcomes are influenced by multiple medical and
              treatment-related factors. PRP is not a stand-alone solution, and
              there is currently no reliable success percentage that can be
              promised for this procedure.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {successFactors.map((factor) => (
              <div
                key={factor}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <span className="font-bold text-pink-300">✓</span>
                <p className="text-sm leading-7 text-gray-200">{factor}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-20">
        <div className="mb-10 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
            Common Questions
          </span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            PRP Treatment FAQs
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-gray-200 bg-white p-5 open:border-pink-200 open:bg-pink-50/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                {faq.question}
                <span className="shrink-0 text-xl text-pink-800 transition-transform group-open:rotate-180">
                  ⌄
                </span>
              </summary>
              <p className="mt-4 border-t border-gray-100 pt-4 leading-7 text-gray-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#fdf2f6] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-pink-800 px-6 py-12 text-center text-white shadow-xl sm:px-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl">
            ♡
          </span>
          <h2 className="mt-6 text-3xl font-bold md:text-4xl">
            Discuss Your Fertility Treatment Options
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-pink-100">
            Speak with the fertility care team at Arpit Test Tube Baby Centre,
            Prayagraj, to understand your diagnosis, available treatment
            options and whether PRP is appropriate to discuss in your case.
          </p>
          <Link
            href="/book-appointment"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-bold text-pink-800 transition hover:bg-pink-50"
          >
            Book Your Appointment <span aria-hidden="true">→</span>
          </Link>
          <p className="mt-5 text-sm text-pink-100">
            Arpit Test Tube Baby Centre, Prayagraj
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-12">
        <p className="text-center text-xs leading-6 text-gray-500">
          Disclaimer: This page is for general educational purposes and does
          not replace medical advice. PRP for endometrial or ovarian use is not
          an established fertility treatment with proven benefit for every
          patient. Suitability, alternatives, uncertainties and risks should
          be discussed with a qualified fertility specialist.
        </p>
      </section>
    </main>
  );
}

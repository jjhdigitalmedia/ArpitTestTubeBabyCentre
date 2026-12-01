import Link from "next/link";

const candidates = [
  "Women who wish to postpone pregnancy for personal, educational or family-planning reasons.",
  "Patients who may undergo chemotherapy, radiotherapy or certain medical treatments that could affect ovarian function.",
  "Women with a family history or risk factors for premature ovarian insufficiency, after specialist assessment.",
  "Individuals who are planning medical procedures that may affect ovarian reserve.",
  "Women who want to understand their fertility preservation options before making future reproductive decisions.",
];

const steps = [
  {
    number: "01",
    title: "Fertility Consultation",
    description:
      "The fertility specialist reviews medical history, age, reproductive goals, menstrual history and any medical conditions that may affect ovarian reserve.",
  },
  {
    number: "02",
    title: "Ovarian Reserve Assessment",
    description:
      "Investigations such as AMH testing and an ultrasound assessment of antral follicle count may be used to evaluate ovarian reserve and plan treatment.",
  },
  {
    number: "03",
    title: "Ovarian Stimulation",
    description:
      "Prescribed hormonal medicines are used for a short period to encourage multiple follicles to develop. The response is monitored through ultrasound scans and, when required, blood tests.",
  },
  {
    number: "04",
    title: "Egg Retrieval",
    description:
      "When the follicles are ready, a planned trigger medication is given. Mature eggs are collected through a transvaginal ultrasound-guided procedure, usually under sedation or anaesthesia.",
  },
  {
    number: "05",
    title: "Egg Assessment and Freezing",
    description:
      "The laboratory identifies mature eggs suitable for freezing. These are generally preserved using vitrification, a rapid-freezing technique.",
  },
  {
    number: "06",
    title: "Cryogenic Storage",
    description:
      "The frozen eggs are stored in specialised cryogenic tanks under controlled conditions, with appropriate identification, consent and storage records.",
  },
];

const benefits = [
  {
    title: "Future Family-Planning Option",
    description:
      "Egg freezing may preserve an option to attempt pregnancy at a later stage, although it does not guarantee a future birth.",
  },
  {
    title: "Medical Fertility Preservation",
    description:
      "It may be considered before certain cancer treatments or medical procedures that could affect ovarian function.",
  },
  {
    title: "Preserves Eggs at the Age of Freezing",
    description:
      "Eggs are preserved at the age they are collected. Age at freezing is an important factor when estimating future outcomes.",
  },
  {
    title: "No Immediate Fertilisation Required",
    description:
      "Eggs can be stored unfertilised, so a sperm source is not required at the time of egg freezing.",
  },
];

const considerations = [
  {
    title: "No Guarantee of Pregnancy",
    description:
      "Some frozen eggs may not survive thawing, fertilise or develop into embryos. Egg freezing cannot guarantee a future pregnancy or live birth.",
  },
  {
    title: "Age at Freezing Matters",
    description:
      "Egg age is an important factor in future outcomes. In general, outcomes are more favourable when eggs are frozen at a younger age, but individual results vary.",
  },
  {
    title: "Treatment Takes Planning",
    description:
      "Ovarian stimulation, monitoring and egg retrieval require appointments and a planned treatment cycle. The timeline varies between patients.",
  },
  {
    title: "Possible Side Effects and Risks",
    description:
      "Hormonal medicines may cause temporary symptoms. Egg retrieval also carries procedural risks, including bleeding, infection and, rarely, ovarian hyperstimulation syndrome or injury to nearby structures.",
  },
  {
    title: "Cost and Storage",
    description:
      "The process may involve costs for consultation, medicines, retrieval, laboratory work and ongoing storage. These should be discussed in advance.",
  },
  {
    title: "Future Use May Require IVF",
    description:
      "When a person decides to use frozen eggs, they are generally thawed, fertilised in the laboratory (often using ICSI), and any suitable resulting embryo may be transferred.",
  },
];

const outcomeFactors = [
  "Age at the time the eggs are frozen.",
  "Number of mature eggs successfully collected and stored.",
  "Egg survival after thawing.",
  "Fertilisation and embryo development.",
  "Sperm quality and the laboratory treatment method.",
  "Uterine and overall reproductive health at the time of attempting pregnancy.",
];

const faqs = [
  {
    question: "What is oocyte cryopreservation?",
    answer:
      "Oocyte cryopreservation, commonly called egg freezing, is a fertility preservation method in which mature eggs are collected, rapidly frozen and stored for possible use in the future.",
  },
  {
    question: "Who should consider egg freezing?",
    answer:
      "It may be considered by women who wish to delay pregnancy, people facing certain medical treatments that may affect fertility, or those with specific risk factors for reduced ovarian function. A fertility specialist can help assess whether it is appropriate.",
  },
  {
    question: "Does egg freezing guarantee a baby in the future?",
    answer:
      "No. Egg freezing preserves an opportunity to attempt pregnancy later, but it does not guarantee fertilisation, embryo development, pregnancy or live birth. Outcomes depend on several factors, particularly age at freezing and the number of mature eggs stored.",
  },
  {
    question: "At what age should eggs be frozen?",
    answer:
      "There is no single ideal age for everyone. Age at freezing is an important factor because egg quality and quantity generally change over time. A specialist can discuss ovarian reserve, personal circumstances and realistic expectations.",
  },
  {
    question: "How many eggs should be frozen?",
    answer:
      "The number depends on age, ovarian reserve, treatment response and future family-building goals. More than one stimulation cycle may be discussed in some cases. No specific egg number guarantees a baby.",
  },
  {
    question: "How is the egg-freezing procedure performed?",
    answer:
      "The process usually includes fertility assessment, ovarian stimulation with medication, ultrasound and sometimes blood-test monitoring, egg retrieval under sedation or anaesthesia, laboratory assessment and vitrification of suitable mature eggs.",
  },
  {
    question: "Is egg retrieval painful?",
    answer:
      "Egg retrieval is commonly performed with sedation or anaesthesia. Some cramping, bloating or discomfort may occur afterwards. The treating team will explain the procedure, pain management and warning signs.",
  },
  {
    question: "How long can frozen eggs be stored?",
    answer:
      "Eggs are stored in specialised cryogenic conditions. The permitted storage period, renewal of consent and use of stored eggs are subject to applicable laws, regulations and clinic policies. These details should be confirmed with the fertility centre.",
  },
  {
    question: "What happens when I want to use my frozen eggs?",
    answer:
      "The eggs are thawed and generally fertilised with sperm in an IVF laboratory, commonly using intracytoplasmic sperm injection (ICSI). Embryos are monitored, and a suitable embryo may be considered for transfer after medical assessment.",
  },
  {
    question: "Does egg freezing stop or delay menopause?",
    answer:
      "No. Egg freezing does not stop ovarian ageing, preserve ovarian hormone production or delay menopause. It stores some eggs collected at a particular age for possible future use.",
  },
];

export default function OocyteCryopreservation() {
  return (
    <main className="overflow-hidden bg-white text-gray-800">
      {/* Hero */}
      <section className="relative bg-[#fdf2f6]">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-rose-100/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:px-12">
          <div>
            <span className="inline-flex items-center rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-semibold text-pink-800">
              Fertility Preservation
            </span>
            <h1 className="mt-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Oocyte
              <span className="mt-1 block text-pink-800">
                Cryopreservation
              </span>
              <span className="mt-1 block text-2xl font-semibold text-gray-700 sm:text-3xl">
                Egg Freezing for Future Planning
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
              Oocyte cryopreservation, commonly known as egg freezing, is a
              method of preserving mature eggs for possible future use. It may
              be considered by women who wish to delay pregnancy or who are
              facing medical treatments that could affect fertility. It offers
              an option—not a guarantee—of future pregnancy.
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
                Individual Fertility Assessment
              </span>
              <span className="flex items-center gap-2">
                <span className="font-bold text-pink-800">✓</span>
                Planned Egg Preservation
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-pink-200/50 blur-xl" />
            <img
              src="/images/lab0.png"
              alt="Fertility laboratory for oocyte cryopreservation and egg freezing"
              className="relative h-[320px] w-full rounded-[2rem] border-8 border-white object-cover shadow-2xl sm:h-[440px]"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 shadow-xl sm:left-8">
              <p className="font-bold text-gray-900">Preserve an Option</p>
              <p className="mt-1 text-sm text-gray-500">
                Understand your fertility preservation choices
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
            What Is Oocyte Cryopreservation?
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-600">
            Oocyte cryopreservation is a fertility preservation technique in
            which mature eggs are collected from the ovaries and frozen for
            possible future use. The eggs are usually preserved through
            vitrification, a rapid-freezing method designed to reduce ice
            crystal formation.
          </p>
          <p className="mt-4 text-base leading-8 text-gray-600">
            When a person decides to use the stored eggs, they are thawed and
            fertilised in an IVF laboratory. Any suitable embryos may then be
            considered for transfer. The chance of a future pregnancy depends
            on several factors, including age at the time of freezing and the
            number of mature eggs stored.
          </p>
        </div>
      </section>

      {/* Candidates */}
      <section className="bg-[#faf7f8] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Is It Right for You?
            </span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Who May Consider Egg Freezing?
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Egg freezing may be considered for personal or medical reasons.
              A fertility consultation helps determine whether it aligns with
              your health, age and future family-planning goals.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {candidates.map((item, index) => (
              <div
                key={item}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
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

      {/* Procedure */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
            Step-by-Step Process
          </span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            How Is Egg Freezing Performed?
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            The process involves ovarian stimulation, monitoring, egg
            retrieval, laboratory assessment and secure storage.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:border-pink-200 hover:shadow-xl"
            >
              <span className="text-4xl font-bold text-pink-100 transition group-hover:text-pink-800">
                {step.number}
              </span>
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-3 leading-7 text-gray-600">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[#fdf2f6] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Potential Advantages
            </span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Benefits of Oocyte Cryopreservation
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Egg freezing can provide reproductive flexibility, while
              outcomes remain dependent on individual factors.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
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
        </div>
      </section>

      {/* Considerations */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
            Important Information
          </span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Limitations and Considerations
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            Understanding the limitations of egg freezing is an important part
            of making an informed decision.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {considerations.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-gray-100 bg-[#faf7f8] p-6"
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
      </section>

      {/* Outcomes */}
      <section className="bg-gray-900 px-5 py-16 text-white sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-300">
              Understanding Outcomes
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              What Influences Future Pregnancy Chances?
            </h2>
            <p className="mt-5 leading-8 text-gray-300">
              Egg freezing does not have one universal success rate. The
              likelihood of a future pregnancy depends on how many mature eggs
              are stored, the age at freezing, egg survival after thawing,
              fertilisation and embryo development. Your specialist can
              discuss estimates based on your individual assessment.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {outcomeFactors.map((factor) => (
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
            Oocyte Cryopreservation FAQs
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
            Plan Ahead with Fertility Preservation
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-pink-100">
            Speak with the fertility care team at Arpit Test Tube Baby Centre,
            Prayagraj, to understand your ovarian reserve, egg-freezing options
            and realistic expectations for future use.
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
          Disclaimer: This information is for general educational purposes and
          should not replace individual medical advice. Egg freezing does not
          guarantee a future pregnancy or live birth. Suitability, expected
          outcomes, risks, costs and storage arrangements should be discussed
          with a qualified fertility specialist and confirmed in accordance
          with applicable regulations.
        </p>
      </section>
    </main>
  );
}

import Link from "next/link";

const candidates = [
  "Couples undergoing IVF who have suitable embryos remaining after an embryo transfer or treatment cycle.",
  "Patients who need to postpone embryo transfer for medical, hormonal or uterine reasons.",
  "People preparing for certain cancer treatments or other medical care that may affect future fertility, after specialist counselling.",
  "Patients having a freeze-all cycle when fresh embryo transfer is not advised or is not suitable.",
  "Couples who wish to preserve suitable embryos for possible future family-building, subject to consent and applicable regulations.",
];

const steps = [
  {
    number: "01",
    title: "Fertility Assessment",
    description:
      "The fertility specialist reviews the couple's medical history, treatment goals and whether embryo freezing is an appropriate option.",
  },
  {
    number: "02",
    title: "Ovarian Stimulation",
    description:
      "When required, the female partner receives prescribed medication to stimulate the ovaries. Follicle development is monitored with ultrasound scans and, where appropriate, blood tests.",
  },
  {
    number: "03",
    title: "Egg Retrieval",
    description:
      "Mature eggs are collected through a planned transvaginal ultrasound-guided procedure, usually under sedation or anaesthesia.",
  },
  {
    number: "04",
    title: "Fertilisation and Embryo Culture",
    description:
      "The eggs are fertilised with sperm in the IVF laboratory. Embryos are cultured and assessed over the following days according to the laboratory's protocol.",
  },
  {
    number: "05",
    title: "Embryo Vitrification",
    description:
      "Embryos considered suitable for freezing are cryopreserved, commonly using vitrification, a rapid-freezing technique.",
  },
  {
    number: "06",
    title: "Secure Storage and Future Use",
    description:
      "Frozen embryos are stored in specialised cryogenic tanks with identification, consent and storage records. They may be considered for future frozen embryo transfer.",
  },
];

const benefits = [
  {
    title: "Future Transfer Options",
    description:
      "Suitable embryos can be stored for possible transfer in a later treatment cycle, subject to clinical assessment and consent.",
  },
  {
    title: "Avoids Repeating Every IVF Step",
    description:
      "If stored embryos are available and suitable, a future transfer may not require another ovarian stimulation and egg retrieval cycle.",
  },
  {
    title: "Flexible Treatment Timing",
    description:
      "Embryo transfer can be planned for a later time when the patient's medical condition and uterine preparation are appropriate.",
  },
  {
    title: "Fertility Preservation",
    description:
      "For selected patients, embryos may be created and stored before medical treatment that could affect reproductive potential.",
  },
];

const considerations = [
  {
    title: "Not Every Embryo Is Suitable for Freezing",
    description:
      "Embryos are assessed by the embryology team. Not all fertilised eggs develop to a stage or quality considered suitable for cryopreservation.",
  },
  {
    title: "Survival After Thawing Is Not Guaranteed",
    description:
      "Many embryos survive the warming process, but survival is not guaranteed and can vary with embryo characteristics and laboratory factors.",
  },
  {
    title: "Pregnancy Is Not Guaranteed",
    description:
      "A frozen embryo transfer may not result in implantation, pregnancy or live birth. Outcomes depend on multiple clinical factors.",
  },
  {
    title: "Storage and Consent Requirements",
    description:
      "Storage involves ongoing documentation, consent and fees. Duration, renewal and use are subject to applicable law and regulatory requirements.",
  },
  {
    title: "Emotional and Ethical Decisions",
    description:
      "Patients should understand and document decisions about future use, continued storage and other permitted options for stored embryos.",
  },
  {
    title: "Treatment May Still Be Needed",
    description:
      "A future frozen embryo transfer requires medical review and preparation of the uterine lining. Some patients may need additional investigations or treatment.",
  },
];

const outcomeFactors = [
  "Age of the egg provider at the time eggs were collected.",
  "Embryo development stage and laboratory assessment.",
  "Embryo survival after warming.",
  "Uterine health and endometrial preparation at transfer.",
  "Sperm factors and the fertilisation method used.",
  "The patient's overall health and individual clinical circumstances.",
];

const faqs = [
  {
    question: "What is embryo banking?",
    answer:
      "Embryo banking, also called embryo cryopreservation, is the process of creating embryos through IVF, assessing them in the laboratory and freezing suitable embryos for possible future use.",
  },
  {
    question: "Who may consider embryo banking?",
    answer:
      "It may be considered by people undergoing IVF who have suitable embryos for storage, patients who need to delay transfer, or selected patients seeking fertility preservation before certain medical treatments. A fertility specialist can assess suitability.",
  },
  {
    question: "How are embryos frozen?",
    answer:
      "Embryos suitable for storage are commonly frozen using vitrification, a rapid-freezing technique. The embryology team follows laboratory protocols for preparation, identification and storage.",
  },
  {
    question: "At what stage can embryos be frozen?",
    answer:
      "Depending on the treatment plan and laboratory practice, embryos may be frozen at different developmental stages, including the cleavage stage or blastocyst stage. The treating team will explain the approach recommended in a particular case.",
  },
  {
    question: "How long can frozen embryos be stored?",
    answer:
      "Storage duration and permitted use depend on applicable laws, regulations, consent and clinic arrangements. The clinic should explain the relevant storage period, renewal process and documentation before freezing.",
  },
  {
    question: "Do all embryos survive the thawing process?",
    answer:
      "No. Many embryos survive warming, particularly with modern vitrification methods, but survival is not guaranteed. The outcome can depend on embryo characteristics and laboratory factors.",
  },
  {
    question: "Does embryo banking guarantee pregnancy?",
    answer:
      "No. Embryo banking preserves embryos for possible future use, but it does not guarantee implantation, pregnancy or live birth. Outcomes depend on embryo, patient and treatment factors.",
  },
  {
    question: "Is embryo banking the same as egg freezing?",
    answer:
      "No. In egg freezing, unfertilised eggs are frozen. In embryo banking, eggs are first fertilised with sperm in the laboratory and suitable resulting embryos are then frozen.",
  },
  {
    question: "What happens when we want to use stored embryos?",
    answer:
      "The fertility team reviews the medical history and storage documentation, prepares the uterine lining when appropriate, warms a selected embryo and performs a frozen embryo transfer if clinically suitable.",
  },
  {
    question: "Can embryos be stored before cancer treatment?",
    answer:
      "Embryo cryopreservation may be an option for some people before treatments that could affect fertility. Timing can be important, so patients should discuss fertility preservation with their oncology and fertility teams as early as possible.",
  },
];

export default function EmbryoBankClient() {
  return (
    <main className="overflow-hidden bg-white text-gray-800">
      {/* Hero */}
      <section className="relative bg-[#fdf2f6]">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-rose-100/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:px-12">
          <div>
            <span className="inline-flex items-center rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-semibold text-pink-800">
              Advanced IVF Laboratory Care
            </span>
            <h1 className="mt-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Embryo Banking
              <span className="mt-1 block text-pink-800">
                Cryopreservation
              </span>
              <span className="mt-1 block text-2xl font-semibold text-gray-700 sm:text-3xl">
                Preserve Embryos for Future Use
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
              Embryo banking is a fertility preservation process in which
              embryos created through IVF are assessed, frozen and stored for
              possible future transfer. It can offer flexibility in treatment
              planning, but it does not guarantee a future pregnancy.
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
                Embryo Cryopreservation
              </span>
              <span className="flex items-center gap-2">
                <span className="font-bold text-pink-800">✓</span>
                Future Transfer Planning
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-pink-200/50 blur-xl" />
            <img
              src="/images/lab0.png"
              alt="IVF laboratory for embryo banking and cryopreservation"
              className="relative h-[320px] w-full rounded-[2rem] border-8 border-white object-cover shadow-2xl sm:h-[440px]"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 shadow-xl sm:left-8">
              <p className="font-bold text-gray-900">Plan for the Future</p>
              <p className="mt-1 text-sm text-gray-500">
                Understand embryo storage and future use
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
            What Is Embryo Banking?
          </h2>
          <p className="mt-6 text-base leading-8 text-gray-600">
            Embryo banking involves creating embryos through in-vitro
            fertilisation (IVF), monitoring their development in the
            embryology laboratory and cryopreserving embryos considered
            suitable for storage. Vitrification, a rapid-freezing technique,
            is commonly used for embryo cryopreservation.
          </p>
          <p className="mt-4 text-base leading-8 text-gray-600">
            Stored embryos may be considered for a frozen embryo transfer in a
            later cycle. The timing and suitability of transfer depend on the
            patient's medical condition, uterine preparation, embryo
            characteristics, consent and applicable regulations.
          </p>
        </div>
      </section>

      {/* Candidates */}
      <section className="bg-[#faf7f8] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Patient Selection
            </span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Who May Consider Embryo Banking?
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Embryo cryopreservation may be considered in different IVF and
              fertility-preservation situations after individual assessment.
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
            How Is Embryo Banking Performed?
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            The process generally includes IVF, embryo development assessment,
            freezing and secure storage. The exact plan varies by patient.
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
              Benefits of Embryo Banking
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Embryo banking can provide additional options for treatment
              timing and future family planning.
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
            Understanding the practical, medical and emotional considerations
            is an important part of making an informed decision.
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
              What Influences Frozen Embryo Transfer Outcomes?
            </h2>
            <p className="mt-5 leading-8 text-gray-300">
              Embryo survival after warming and the chance of pregnancy are
              different measures. Neither a high thaw-survival rate nor a
              particular embryo grade guarantees a pregnancy or live birth.
              Your fertility specialist can explain the clinic's verified
              outcome data and how it applies to your circumstances.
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
            Embryo Banking FAQs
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
            Plan Your Future Fertility Options
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-pink-100">
            Speak with the fertility care team at Arpit Test Tube Baby Centre,
            Prayagraj, to understand embryo cryopreservation, storage
            requirements and future frozen embryo transfer options.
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
          Disclaimer: This information is for general educational purposes
          and should not replace individual medical advice. Embryo storage,
          consent, duration and use are subject to applicable medical and legal
          requirements. Treatment suitability and outcomes vary. Consult a
          qualified fertility specialist for advice based on your situation.
        </p>
      </section>
    </main>
  );
}

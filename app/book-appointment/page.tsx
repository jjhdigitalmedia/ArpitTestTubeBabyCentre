import React from 'react'
import BookAppointmentHome from '../Components/BookAppointmentHome'
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book an Appointment | Arpit Test Tube Baby Centre Prayagraj",

  description:
    "Book an appointment at Arpit Test Tube Baby Centre, Prayagraj. Consult Dr. Vandana Bansal for IVF, infertility and fertility-related care.",

  keywords: [
    "Book IVF Appointment in Prayagraj",
    "IVF Doctor Appointment Prayagraj",
    "Infertility Specialist Appointment",
    "IVF Consultation Prayagraj",
    "Fertility Clinic Appointment",
    "Dr. Vandana Bansal Appointment",
  ],

  alternates: {
    canonical: "https://arpitivf.com/book-appointment",
  },

  openGraph: {
    title: "Book an Appointment | Arpit Test Tube Baby Centre",
    description:
      "Schedule your consultation at Arpit Test Tube Baby Centre, Prayagraj.",
    url: "https://arpitivf.com/book-appointment",
    siteName: "Arpit Test Tube Baby Centre",
    type: "website",
    images: [
      {
        url: "https://arpit-test-tube-baby-centre.vercel.app/book-appointment",
        width: 1200,
        height: 630,
        alt: "Book an Appointment at Arpit Test Tube Baby Centre",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Book an Appointment | Arpit Test Tube Baby Centre",
    description:
      "Schedule your consultation at Arpit Test Tube Baby Centre, Prayagraj.",
    images: [
      "https://arpitivf.com/images/og/book-appointment.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};
const page = () => {
  return (
    <div>
      <BookAppointmentHome />
    </div>
  )
}

export default page
"use client";
import { InlineWidget } from "react-calendly";
export const Calender = () => {
  return (
    <section className="max-w-[75%] mx-auto bg-[#1992f0] px-4 py-20">
      {/* Heading */}
      <h2 className="text-center text-4xl md:text-5xl font-bold text-white">
        Let’s Talk About Your <br className="hidden md:block" />
        Design Needs
      </h2>

      {/* Sub text */}
      <p className="mx-auto mt-6 max-w-3xl text-center text-white/90 text-lg">
        Have a project in mind or questions about our subscription plans?
        Schedule a quick Google Meet with us to discuss your product, goals,
        and how we can help.
      </p>

      {/* Calendar container */}
      <div className="mx-auto mt-14 max-w-6xl rounded-2xl bg-white shadow-2xl overflow-hidden">
        <InlineWidget
          url="https://calendly.com/YOUR_USERNAME/30min"
          styles={{ height: "720px" }}
        />
      </div>
    </section>
  );
}

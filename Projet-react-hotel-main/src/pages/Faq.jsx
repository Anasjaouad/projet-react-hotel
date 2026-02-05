import { useState } from "react";

const faqs = [
  {
    q: "How do I book an apartment?",
    a: "Select an apartment, choose your dates, and confirm the booking directly from your dashboard.",
  },
  {
    q: "Can I cancel or modify my booking?",
    a: "Yes, you can manage or cancel your bookings depending on the cancellation policy of the listing.",
  },
  {
    q: "Are payments secure on this platform?",
    a: "Absolutely. All payments are encrypted and processed through secure and trusted providers.",
  },
  {
    q: "How can I update my profile information?",
    a: "Go to your dashboard, open the profile section, and update your personal details easily.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="min-h-screen bg-gray-50 py-20 px-4">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900">
          Frequently Asked Questions
        </h2>
        <p className="mt-4 text-gray-500 text-lg">
          Clear answers to common questions about our platform.
        </p>
      </div>

      {/* FAQ Container */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-md overflow-hidden">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="border-b last:border-none border-gray-200"
            >
              {/* Question */}
              <button
                onClick={() =>
                  setOpenIndex(isOpen ? null : index)
                }
                className="
                  w-full flex items-center justify-between
                  px-8 py-6
                  text-left
                  text-gray-900 font-semibold text-lg
                  hover:bg-gray-50 transition
                "
              >
                <span className="w-full pr-6">
                  {item.q}
                </span>

                <span
                  className={`
                    text-2xl font-light
                    transition-transform duration-300
                    ${isOpen ? "rotate-45 text-accent" : "text-gray-400"}
                  `}
                >
                  +
                </span>
              </button>

              {/* Answer */}
              <div
                className={`
                  px-8
                  transition-all duration-300 ease-in-out
                  ${isOpen ? "max-h-40 opacity-100 pb-6" : "max-h-0 opacity-0"}
                  overflow-hidden
                `}
              >
                <p className="text-gray-600 leading-relaxed">
                  {item.a}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

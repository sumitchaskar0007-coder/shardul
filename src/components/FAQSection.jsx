import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "What is the duration of the 5 Years Integrated Law course?",
      a: "The 5 Years Integrated Law program is of five years duration divided into ten semesters, as prescribed by the Bar Council of India (BCI)."
    },
    {
      q: "Which courses are offered under the 5 Years Law program?",
      a: "The college offers integrated law courses such as B.A. LL.B and B.B.A. LL.B combining undergraduate studies with professional legal education."
    },
    {
      q: "Who is eligible to apply for the 5 Years Law course?",
      a: "Students who have passed 10+2 (HSC or equivalent) with a minimum of 45% marks (40% for reserved categories) are eligible to apply."
    },
    {
      q: "Is the 5 Years Law course approved by the Bar Council of India?",
      a: "Yes, the 5 Years Integrated Law program is fully approved by the Bar Council of India (BCI)."
    },
    {
      q: "What is the admission process for the 5 Years Law program?",
      a: "Admissions are carried out as per university and government norms, based on merit, entrance criteria (if applicable), and document verification."
    },
    {
      q: "Does the college provide internships during the course?",
      a: "Yes, students are encouraged and guided to undertake internships with advocates, courts, law firms, NGOs, and legal aid centers from early semesters."
    },
    {
      q: "Are moot courts and practical training included?",
      a: "Yes, regular moot courts, legal drafting, client counseling, court visits, and practical training are an integral part of the curriculum."
    },
    {
      q: "What career opportunities are available after completing 5 Years Law?",
      a: "Graduates can pursue careers as advocates, judicial services aspirants, corporate legal advisors, legal consultants, academicians, or pursue higher studies like LL.M."
    }
  ];

  return (
    <section className="w-full bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm md:text-base max-w-xl mx-auto">
            Common questions related to the 5 Years Integrated Law course,
            admissions, academics, and career opportunities.
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-md"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <span className="font-semibold text-gray-900 text-sm md:text-base">
                    {index + 1}. {faq.q}
                  </span>
                  {isOpen ? (
                    <Minus className="w-5 h-5 text-blue-700" />
                  ) : (
                    <Plus className="w-5 h-5 text-blue-700" />
                  )}
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-40 px-4 pb-4" : "max-h-0 px-4"
                  }`}
                >
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

import React from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";

export default function Udan() {
  const { id } = useParams();

  const udanData = {
    1: {
      title: "Udan 1 – Legal Awareness",
      description:
        "Udan 1 focuses on building a strong foundation of legal awareness among students by introducing basic concepts of law, justice, and civic responsibility.",
      image: "/assets/books/udan.png",
      pdf: "/assets/books/Udan 1.pdf",
    },
    2: {
      title: "Udan 2 – Constitutional Values",
      description:
        "Udan 2 introduces students to constitutional values, fundamental rights, duties, and the importance of justice in a democratic society.",
      image: "/assets/books/udan.png",
      pdf: "/assets/books/Udan 2.pdf",
    },
    3: {
      title: "Udan 3 – Community Legal Literacy",
      description:
        "Udan 3 emphasizes community engagement and legal literacy programs aimed at spreading awareness and social responsibility.",
      image: "/assets/books/udan.png",
      pdf: "/assets/books/Udan 3.pdf",
    },
    4: {
      title: "Udan 4 – Professional Orientation",
      description:
        "Udan 4 provides professional orientation for students aspiring to pursue careers in advocacy, judiciary, and corporate law.",
      image: "/assets/books/udan.png",
      pdf: "/assets/books/Udan 4.pdf",
    },
    5: {
      title: "Udan 5 – Judicial Exposure",
      description:
        "Udan 5 offers practical exposure to courts, legal institutions, and judicial processes to bridge theory and practice.",
      image: "/assets/books/udan.png",
      pdf: "/assets/books/Udan 5.pdf",
    },
    6: {
      title: "Udan 6 – Legal Drafting & Research",
      description:
        "Udan 6 develops essential legal drafting, documentation, and research skills required for professional legal practice.",
      image: "/assets/books/udan.png",
      pdf: "/assets/books/Udan 6.pdf",
    },
    7: {
      title: "Udan 7 – Moot Court Training",
      description:
        "Udan 7 focuses on practical advocacy training through moot courts, mock trials, and case simulations.",
      image: "/assets/books/udan.png",
      pdf: "/assets/books/Udan 7.pdf",
    },
    8: {
      title: "Udan 8 – Leadership & Ethics",
      description:
        "Udan 8 emphasizes leadership development, ethical values, and preparation for long-term success in the legal profession.",
      image: "/assets/books/udan.png",
      pdf: "/assets/books/Udan 8.pdf",
    },
  };

  const udan = udanData[id];

  if (!udan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold text-gray-600">
          Udan Program Not Found
        </h2>
      </div>
    );
  }

  return (
    <>
      {/* ================= SEO ================= */}
      <Helmet>
        <title>{udan.title} | Udan Program</title>
        <meta name="description" content={udan.description} />
      </Helmet>

      {/* ================= PAGE ================= */}
      <section className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">

          {/* MAIN CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">

              {/* LEFT: IMAGE */}
              <div className="h-full">
                <img
                  src={udan.image}
                  alt={udan.title}
                  className="w-full h-full object-cover md:min-h-[420px]"
                />
              </div>

              {/* RIGHT: CONTENT */}
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {udan.title}
                </h1>

                <p className="text-gray-600 leading-relaxed mb-8">
                  {udan.description}
                </p>

                {/* ACTION BUTTONS */}
                <div className="flex flex-wrap gap-4">
                  <a
                    href={udan.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition"
                  >
                    View Book
                  </a>

                  <a
                    href={udan.pdf}
                    download
                    className="px-6 py-3 border border-blue-700 text-blue-700 rounded-lg font-semibold hover:bg-blue-50 transition"
                  >
                    Download Book
                  </a>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

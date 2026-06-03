import React from "react";
import { Helmet } from "react-helmet-async";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <>
      {/* ================= SEO ================= */}
      <Helmet>
        <title>Contact | Adv. Shardul Sudhakarrao Jadhavar</title>
        <meta
          name="description"
          content="Contact Adv. Shardul Sudhakarrao Jadhavar, Vice President – School & Academic Affairs. Reach us for institutional collaboration, academic initiatives, and leadership engagements."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Helmet>

      {/* ================= PAGE ================= */}
      <section className="min-h-screen bg-gray-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* HEADER */}
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0A192F] mb-4">
              Contact Us
            </h1>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
              For academic collaborations, institutional partnerships,
              leadership engagements, and official communication, please reach
              out through the details below.
            </p>
          </div>

          {/* CONTENT GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">

            {/* LEFT: CONTACT DETAILS */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">

              <h2 className="text-xl sm:text-2xl font-semibold text-[#0A192F] mb-6">
                Office Contact Information
              </h2>

              <div className="space-y-6">

                {/* ADDRESS */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-blue-50 text-blue-700 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base">
                      Office Address
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                      Narhe, Pune<br />
                      Maharashtra, India
                    </p>
                  </div>
                </div>

                {/* PHONE */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-blue-50 text-blue-700 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base">
                      Phone
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      +91 9823872816 / 9822018921
                    </p>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-blue-50 text-blue-700 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base">
                      Email
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base break-all">
                      lutjfoundationa@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              {/* NOTE */}
              <div className="mt-8 p-4 bg-blue-50 rounded-lg text-xs sm:text-sm text-gray-700 leading-relaxed">
                Official meetings and institutional visits are scheduled
                strictly by prior appointment.
              </div>
            </div>

            {/* RIGHT: MAP */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30278.13710415687!2d73.80464127947376!3d18.44887904881133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2953f2263c307%3A0x79aeb881437adebd!2sNarhe%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1768987606305!5m2!1sen!2sin"
                className="w-full h-[300px] sm:h-[400px] lg:h-[450px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Narhe Pune Location"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

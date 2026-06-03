import React from "react";
import {
  Heart, Users, BookOpen, Home, Stethoscope, Award, Target,
  Globe, Calendar, MapPin, ChevronRight, Trophy, Shield,
  TrendingUp, Lightbulb, Zap, GraduationCap
} from "lucide-react";

const Initiatives = () => {
  return (
    <div className="w-full min-h-screen bg-[#FFFCF7] overflow-x-hidden">

      {/* ================= HERO ================= */}
      <section className="bg-[#0A192F] text-white px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">

          {/* TEXT */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#38BDF8]/20 px-4 py-2 rounded-full mb-5">
              <Heart className="w-4 h-4 text-[#38BDF8]" />
              <span className="text-xs sm:text-sm text-[#BAE6FD]">
                Social Initiatives
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Transforming Lives,
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC]">
                Building Communities
              </span>
            </h1>

            <p className="mt-6 text-sm sm:text-base md:text-lg text-[#BAE6FD] max-w-xl">
              A commitment to social welfare through education, healthcare,
              empowerment, and sustainable community development.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button className="px-6 py-3 bg-white text-[#0A192F] font-semibold rounded-lg">
                Explore Initiatives
              </button>
              <button className="px-6 py-3 border border-white/50 rounded-lg">
                Get Involved
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-4">
            {[
              ["25,000+", "Beneficiaries"],
              ["15+", "Years Service"],
              ["50+", "Villages"],
              ["100+", "Programs"]
            ].map(([num, label], i) => (
              <div key={i} className="bg-[#172A45] rounded-xl p-5 border border-[#38BDF8]/20">
                <div className="text-2xl sm:text-3xl font-bold">{num}</div>
                <div className="text-xs sm:text-sm text-[#BAE6FD]">{label}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* INTRO */}
        <section className="bg-white rounded-2xl border border-[#EDE7DE] p-6 sm:p-10 text-center mb-14">
          <Award className="w-10 h-10 mx-auto text-[#0A192F] mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Adv. Shardul Sudhakarrao Jadhavar
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#475569] max-w-3xl mx-auto">
            For over 15 years, these initiatives have empowered communities across Maharashtra
            through education, healthcare, legal aid, and sustainable development.
          </p>
        </section>

        {/* CORE VALUES */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ["Compassion", Heart],
              ["Sustainability", TrendingUp],
              ["Inclusivity", Globe],
              ["Innovation", Lightbulb]
            ].map(([title, Icon], i) => (
              <div key={i} className="bg-white border border-[#EDE7DE] rounded-xl p-6 text-center">
                <Icon className="w-8 h-8 mx-auto text-[#0A192F] mb-3" />
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-[#475569]">
                  Creating meaningful, long-term social impact.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* INITIATIVES */}
        <section className="mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
            Our Social Initiatives
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              ["Educational Scholarships", BookOpen],
              ["Rural Health Camps", Stethoscope],
              ["Women Empowerment", Users],
              ["Community Development", Home],
              ["Legal Aid Clinics", Shield],
              ["Youth Development", Trophy]
            ].map(([title, Icon], i) => (
              <div key={i} className="bg-white rounded-xl border border-[#EDE7DE] p-6 hover:shadow-lg transition">
                <Icon className="w-10 h-10 text-[#0A192F] mb-4" />
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-sm text-[#475569]">
                  Structured programs addressing real social challenges.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* IMPACT */}
        <section className="bg-[#0A192F] text-white rounded-2xl p-10 text-center mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">
            Cumulative Impact
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              ["25K+", "Lives Impacted"],
              ["500+", "Scholarships"],
              ["50+", "Health Camps"],
              ["2000+", "Women Empowered"]
            ].map(([num, label], i) => (
              <div key={i}>
                <div className="text-3xl sm:text-4xl font-bold">{num}</div>
                <div className="text-sm text-[#BAE6FD]">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-[#0A192F] to-[#172A45] rounded-3xl p-10 text-center text-white">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Join Our Mission
          </h3>
          <p className="text-[#BAE6FD] max-w-xl mx-auto mb-6">
            Become a volunteer, partner, or supporter in building stronger communities.
          </p>
          <button className="px-8 py-3 bg-white text-[#0A192F] font-bold rounded-lg">
            Become a Volunteer
          </button>
        </section>

      </main>
    </div>
  );
};

export default Initiatives;

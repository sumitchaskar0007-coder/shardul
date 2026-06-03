import React from "react";
import {
  Target, GraduationCap, Globe, Users, Award, Sparkles, ArrowRight,
  Star, Shield, Zap, BookOpen, Building2, TrendingUp,
  Calendar, Layers, Eye, Rocket, Brain, Lightbulb,
  ChevronRight, BarChart3, School, Building, Quote
} from "lucide-react";

const LeadershipVision = () => {
  return (
    <div className="w-full min-h-screen bg-[#FFFCF7] text-[#1E293B] overflow-x-hidden">

      {/* FONT */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');
        body { font-family: 'Inter', sans-serif; }
        h1,h2,h3,h4 { font-family: 'Poppins', sans-serif; }
      `}</style>

      {/* ================= HERO ================= */}
      <section className="relative bg-[#0A192F] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 text-center">
        <div className="max-w-5xl mx-auto">

          <div className="inline-flex items-center justify-center p-3 bg-[#38BDF8]/10 rounded-xl mb-6">
            <Sparkles className="w-6 h-6 text-[#38BDF8]" />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Academic Vision
            <span className="block text-[#BAE6FD] font-normal mt-2 text-xl sm:text-2xl md:text-3xl">
              2030 & Beyond
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base md:text-lg text-[#E2E8F0] max-w-3xl mx-auto leading-relaxed">
            A transformative roadmap for establishing a premier private university
            grounded in ethics, innovation, and global leadership.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 max-w-3xl mx-auto">
            {[
              ['25+', 'Years Experience'],
              ['15+', 'Institutions'],
              ['95%', 'Placements'],
              ['₹500Cr+', 'Value']
            ].map(([value, label], i) => (
              <div key={i} className="bg-[#172A45] rounded-xl p-4 border border-[#38BDF8]/20">
                <div className="text-xl sm:text-2xl font-bold text-white">{value}</div>
                <div className="text-xs sm:text-sm text-[#E2E8F0]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* VISION STATEMENT */}
        <section className="bg-white rounded-2xl border border-[#EDE7DE] p-6 sm:p-10 text-center mb-12">
          <Target className="w-10 h-10 mx-auto text-[#0A192F] mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Our Transformative Vision
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#475569] max-w-3xl mx-auto leading-relaxed">
            To establish a premier private university that integrates academic
            excellence with ethical leadership—preparing future-ready global citizens.
          </p>
          <div className="flex justify-center items-center gap-2 mt-5 text-[#38BDF8] text-sm">
            <Quote className="w-4 h-4" />
            Education that Transforms
          </div>
        </section>

        {/* PILLARS */}
        <section className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">
            Pillars of Our Vision
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ['Private University', GraduationCap],
              ['Quality Education', BookOpen],
              ['Ethical Values', Shield],
              ['Leadership Readiness', Users]
            ].map(([title, Icon], i) => (
              <div key={i} className="bg-white rounded-xl border border-[#EDE7DE] p-5">
                <Icon className="w-6 h-6 text-[#0A192F] mb-3" />
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Building strong academic foundations with global relevance.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* IMPACT GOALS */}
        <section className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">
            Impact Goals by 2030
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              ['10K+', 'Students'],
              ['500+', 'Faculty'],
              ['50+', 'Programs'],
              ['100+', 'Partners']
            ].map(([num, label], i) => (
              <div key={i} className="bg-white border border-[#EDE7DE] rounded-xl p-6 text-center">
                <div className="text-2xl sm:text-3xl font-bold">{num}</div>
                <div className="text-sm text-[#475569] mt-1">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ROADMAP */}
        <section className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">
            Strategic Roadmap
          </h2>

          <div className="space-y-6 max-w-3xl mx-auto">
            {[
              ['2024–25', 'Planning & Infrastructure'],
              ['2025–26', 'Accreditation & Partnerships'],
              ['2026–27', 'University Launch'],
              ['2028+', 'Global Expansion']
            ].map(([year, text], i) => (
              <div key={i} className="bg-white border border-[#EDE7DE] rounded-xl p-5 flex gap-4">
                <div className="font-bold text-[#0A192F] min-w-[72px]">{year}</div>
                <p className="text-sm text-[#475569] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ASPIRATION */}
        <section className="bg-[#0A192F] rounded-2xl p-8 sm:p-12 text-white text-center">
          <Globe className="w-10 h-10 mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Our Ultimate Aspiration
          </h2>
          <p className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto leading-relaxed">
            To nurture leaders who serve society, innovate responsibly,
            and elevate India’s global educational footprint.
          </p>
        </section>

      </main>
    </div>
  );
};

export default LeadershipVision;

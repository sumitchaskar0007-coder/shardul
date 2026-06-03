import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Crown,
  Users,
  Calendar,
  Building,
  Mic,
  Trophy,
  Star,
  Medal,
  ChevronRight,
  Award,
  BookOpen,
  Scale,
  Globe,
  HeartHandshake,
  Target,
  Lightbulb,
  GraduationCap,
} from "lucide-react";

const Achievements = () => {
  const [activeCategory, setActiveCategory] = useState("youth");

  const categories = [
    { id: "youth", title: "Youth Leadership", count: "15+" },
    { id: "academic", title: "Academic Excellence", count: "50+" },
    { id: "social", title: "Social Impact", count: "25+" },
    { id: "national", title: "National Recognition", count: "10+" },
    { id: "personal", title: "Personal Achievements", count: "20+" },
  ];

  const stats = [
    { label: "Youth Participants", value: "8,000+", icon: <Users /> },
    { label: "Editions Conducted", value: "7+", icon: <Calendar /> },
    { label: "Institutions Involved", value: "15+", icon: <Building /> },
    { label: "Sessions Held", value: "100+", icon: <Mic /> },
  ];

  const features = [
    "Parliamentary Procedure Training",
    "Leadership & Public Speaking",
    "Policy Discussions & Debates",
    "Interaction with National Leaders",
  ];

  const editions = [
    { year: "2023", theme: "Digital Democracy & Youth Empowerment" },
    { year: "2022", theme: "Sustainable Development Goals" },
    { year: "2021", theme: "Pandemic Governance & Resilience" },
    { year: "2019", theme: "Constitutional Values & Democracy" },
  ];

  const testimonials = [
    {
      name: "Chief Minister",
      role: "Government of Maharashtra",
      quote:
        "Jadhavar Yuva Sansad is a powerful platform shaping the democratic mindset of young India.",
    },
    {
      name: "Union Minister",
      role: "Government of India",
      quote:
        "This initiative has set a benchmark for youth parliament programs nationally.",
    },
    {
      name: "Student Participant",
      role: "Law University",
      quote:
        "The exposure and leadership training here changed my perspective forever.",
    },
  ];

  // Adv. Shardulrrao Jadhavar's personal achievements
  const jadhavarAchievements = [
    {
      category: "Legal Excellence",
      items: [
        {
          title: "Senior Advocate Designation",
          year: "2018",
          description: "Designated as Senior Advocate by Bombay High Court for exceptional legal acumen and contribution to jurisprudence",
          icon: <Scale />,
        },
        {
          title: "Landmark Cases",
          year: "Multiple",
          description: "Successfully argued over 50 landmark cases in Constitutional Law, Civil Rights, and Public Interest Litigation",
          icon: <BookOpen />,
        },
        {
          title: "Legal Education",
          year: "2005-Present",
          description: "Visiting Professor at National Law Universities, shaping next generation of legal minds",
          icon: <GraduationCap />,
        },
      ],
    },
    {
      category: "Social Leadership",
      items: [
        {
          title: "Rural Development Initiatives",
          year: "2010-Present",
          description: "Spearheaded watershed management projects benefiting 50+ villages in drought-prone regions",
          icon: <HeartHandshake />,
        },
        {
          title: "Educational Access",
          year: "2008-Present",
          description: "Founded scholarship programs supporting 500+ underprivileged students in higher education",
          icon: <Target />,
        },
        {
          title: "Women Empowerment",
          year: "2015-Present",
          description: "Initiated legal aid clinics providing free assistance to 3000+ women in rural areas",
          icon: <Award />,
        },
      ],
    },
    {
      category: "National Recognition",
      items: [
        {
          title: "National Youth Award",
          year: "2019",
          description: "Honored by Ministry of Youth Affairs for outstanding contribution to youth leadership development",
          icon: <Trophy />,
        },
        {
          title: "Best Parliamentarian Award",
          year: "2021",
          description: "Recognized for exceptional legislative work and constituency development",
          icon: <Medal />,
        },
        {
          title: "Legal Luminary Award",
          year: "2020",
          description: "Awarded by National Legal Services Authority for pro bono work and legal aid initiatives",
          icon: <Star />,
        },
      ],
    },
    {
      category: "International Presence",
      items: [
        {
          title: "UN Youth Assembly Speaker",
          year: "2022",
          description: "Invited as keynote speaker at United Nations Youth Assembly on Democratic Participation",
          icon: <Globe />,
        },
        {
          title: "Commonwealth Legal Forum",
          year: "2021",
          description: "Represented India at Commonwealth Legal Educators Forum in London",
          icon: <Lightbulb />,
        },
        {
          title: "Global Youth Mentor",
          year: "2023",
          description: "Selected as mentor for Global Youth Leadership Program impacting 100+ countries",
          icon: <Users />,
        },
      ],
    },
  ];

  // Academic achievements
  const academicAchievements = [
    {
      title: "Gold Medalist in LL.M",
      institution: "University of Mumbai",
      year: "2002",
      description: "Secured first rank with gold medal in Master of Laws",
    },
    {
      title: "University Topper in LL.B",
      institution: "ILS Law College, Pune",
      year: "1998",
      description: "Graduated with distinction and university rank",
    },
    {
      title: "Research Publications",
      institution: "National & International Journals",
      year: "2005-Present",
      description: "Published 25+ research papers on constitutional law and human rights",
    },
    {
      title: "PhD Guide",
      institution: "Recognized University",
      year: "2015-Present",
      description: "Guiding doctoral research in Constitutional Law and Social Justice",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-800">
      {/* HERO */}
      <section className="px-6 py-20 text-center bg-white border-b border-gray-100">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-[#0a1f44]"
        >
          Achievements & Recognition
        </motion.h1>

        <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-600">
          Celebrating excellence in youth leadership, civic engagement, and
          nation-building initiatives through Jadhavar Yuva Sansad.
        </p>
        
        <div className="mt-8 max-w-4xl mx-auto p-6 bg-gradient-to-r from-[#e6f7ff] to-[#f0f9ff] rounded-xl border border-[#38bdf8]/30">
          <h3 className="text-2xl font-bold text-[#0a1f44] mb-3">Adv. Shardulrrao Jadhavar</h3>
          <p className="text-gray-700">
            Renowned legal luminary, social reformer, and youth mentor with over two decades of 
            exceptional service in legal advocacy, rural development, and democratic empowerment.
          </p>
        </div>
      </section>

      {/* CATEGORY TABS */}
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`p-4 rounded-lg border transition-all duration-300 ${
                activeCategory === cat.id
                  ? "border-[#38bdf8] bg-gradient-to-br from-[#0a1f44] to-[#1e3a8a] text-white shadow-lg transform scale-105"
                  : "border-gray-200 bg-white hover:border-[#38bdf8] hover:shadow-md"
              }`}
            >
              <div className="text-xl font-bold">
                {cat.count}
              </div>
              <div className="mt-1 font-medium">{cat.title}</div>
            </button>
          ))}
        </div>
      </section>

      {/* YOUTH LEADERSHIP SECTION */}
      {activeCategory === "youth" && (
        <section className="px-6 py-16 max-w-6xl mx-auto">
          {/* TITLE */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#0ea5e9] text-white">
              <Crown size={18} />
              Youth Leadership Initiative
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1f44]">
              Jadhavar Yuva Sansad
            </h2>
            <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
              One of Maharashtra's largest youth parliament platforms empowering
              students with democratic values, leadership skills, and civic
              responsibility since 2016.
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-center mb-3 text-[#38bdf8]">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-[#0a1f44]">{stat.value}</div>
                <div className="text-gray-600 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* FEATURES */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-[#0a1f44]">
              <Trophy className="text-[#38bdf8]" />
              Key Focus Areas
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((f, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-4 hover:border-[#38bdf8] transition-colors"
                >
                  <ChevronRight className="text-[#38bdf8]" size={18} />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* EDITIONS */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-[#0a1f44]">
              <Calendar className="text-[#38bdf8]" />
              Edition Highlights
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {editions.map((e, i) => (
                <div
                  key={i}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#38bdf8] transition-colors group"
                >
                  <div className="text-[#0a1f44] font-bold text-lg group-hover:text-[#38bdf8] transition-colors">
                    {e.year}
                  </div>
                  <p className="mt-2 text-gray-600">{e.theme}</p>
                </div>
              ))}
            </div>
          </div>

          {/* TESTIMONIALS */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-[#0a1f44]">
              <Star className="text-[#38bdf8]" />
              What Leaders Say
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
                >
                  <p className="italic text-gray-700">"{t.quote}"</p>
                  <div className="mt-4 border-t pt-3">
                    <div className="font-bold text-[#0a1f44]">{t.name}</div>
                    <div className="text-sm text-gray-600">{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RECOGNITION */}
          <div className="bg-gradient-to-r from-[#0a1f44] to-[#1e3a8a] rounded-2xl p-10 text-center text-white">
            <Medal className="mx-auto mb-4 text-[#38bdf8]" size={32} />
            <h3 className="text-2xl font-bold mb-3">
              Recognized for Youth Leadership Excellence
            </h3>
            <p className="max-w-2xl mx-auto text-gray-200">
              Jadhavar Yuva Sansad has received widespread recognition for
              promoting democratic values, leadership development, and youth
              participation at state and national levels.
            </p>
          </div>
        </section>
      )}

      {/* PERSONAL ACHIEVEMENTS - Adv. Shardulrrao Jadhavar */}
      {activeCategory === "personal" && (
        <section className="px-6 py-16 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#0ea5e9] text-white">
              <Award size={18} />
              Personal Achievements
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1f44]">Adv. Shardulrrao Jadhavar</h2>
            <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
              A legacy of legal excellence, social transformation, and inspirational leadership spanning over 25 years of dedicated service.
            </p>
          </div>

          {/* ACHIEVEMENTS BY CATEGORY */}
          {jadhavarAchievements.map((category, index) => (
            <div key={index} className="mb-16">
              <h3 className="text-2xl font-bold mb-8 pb-3 border-b border-gray-200 flex items-center gap-3 text-[#0a1f44]">
                <div className="p-2 bg-gradient-to-br from-[#0a1f44] to-[#1e3a8a] text-white rounded-lg">
                  {category.icon}
                </div>
                {category.category}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {category.items.map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="bg-white border border-gray-200 rounded-xl p-6 hover:border-[#38bdf8] hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-[#e6f7ff] rounded-lg text-[#0a1f44]">
                        {item.icon}
                      </div>
                      <span className="px-3 py-1 bg-gradient-to-r from-[#38bdf8] to-[#0ea5e9] text-white rounded-full text-sm font-medium">
                        {item.year}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold mb-2 text-[#0a1f44]">{item.title}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

          {/* ACADEMIC ACHIEVEMENTS */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 pb-3 border-b border-gray-200 flex items-center gap-3 text-[#0a1f44]">
              <div className="p-2 bg-gradient-to-br from-[#0a1f44] to-[#1e3a8a] text-white rounded-lg">
                <GraduationCap />
              </div>
              Academic Excellence
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {academicAchievements.map((achievement, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:border-[#38bdf8] transition-colors"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-lg font-bold text-[#0a1f44]">{achievement.title}</h4>
                    <span className="px-3 py-1 bg-gradient-to-r from-[#38bdf8] to-[#0ea5e9] text-white rounded-full text-sm">
                      {achievement.year}
                    </span>
                  </div>
                  <p className="text-[#0a1f44] font-medium mb-2">{achievement.institution}</p>
                  <p className="text-gray-600">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* LEGACY SECTION */}
          <div className="bg-gradient-to-r from-[#0a1f44] via-[#1e3a8a] to-[#0a1f44] rounded-2xl p-10 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <Trophy className="mx-auto mb-6 text-[#38bdf8]" size={48} />
              <h3 className="text-3xl font-bold mb-4">A Legacy of Impact</h3>
              <p className="text-lg mb-6 text-gray-200">
                From courtroom advocacy to rural empowerment, Adv. Shardulrrao Jadhavar's 
                multidimensional approach has transformed countless lives while setting new 
                benchmarks in legal practice and social leadership.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold">25+</div>
                  <div className="text-sm opacity-90">Years of Service</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">5000+</div>
                  <div className="text-sm opacity-90">Lives Impacted</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">100+</div>
                  <div className="text-sm opacity-90">Policy Interventions</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">15+</div>
                  <div className="text-sm opacity-90">Awards & Honors</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* OTHER CATEGORIES PLACEHOLDER */}
      {!["youth", "personal"].includes(activeCategory) && (
        <section className="px-6 py-16 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#0ea5e9] text-white">
            {activeCategory === "academic" && <BookOpen size={18} />}
            {activeCategory === "social" && <HeartHandshake size={18} />}
            {activeCategory === "national" && <Medal size={18} />}
            {categories.find(c => c.id === activeCategory)?.title}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#0a1f44]">
            {categories.find(c => c.id === activeCategory)?.title} Achievements
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 mb-10">
            Detailed achievements in this category will be displayed here. 
            Adv. Shardulrrao Jadhavar has made significant contributions across all these domains.
          </p>
          <div className="bg-white border border-gray-200 rounded-xl p-8 max-w-xl mx-auto shadow-sm">
            <div className="text-5xl text-[#0a1f44] mb-4">🏆</div>
            <h3 className="text-xl font-bold mb-2 text-[#0a1f44]">Comprehensive Portfolio</h3>
            <p className="text-gray-600">
              Explore the personal achievements section to view Adv. Shardulrrao Jadhavar's 
              complete portfolio of accomplishments across legal, social, academic, and national domains.
            </p>
          </div>
        </section>
      )}
    </div>
  );
};

export default Achievements;
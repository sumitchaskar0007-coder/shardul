import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { 
  Building,
  Users,
  Calendar,
  BookOpen,
  GraduationCap,
  Shield,
  Target,
  ChevronRight,
  CheckCircle,
  Award,
  Book,
  Heart,
  ArrowRight,
  Star,
  Globe,
  Trophy,
  School,
  Briefcase,
  Scale,
  Landmark,
  Award as AwardIcon
} from 'lucide-react';

export default function EducationalInstitutions() {
  // Color constants - Professional Navy Blue & Sky Blue Scheme
  const colors = {
    navy: '#00264D',          // Dark Navy Blue
    navyDark: '#001A33',      // Darker Navy
    navyMedium: '#1A365D',    // Medium Navy
    navyLight: '#2D436B',     // Lighter Navy
    skyBlue: '#4A90E2',       // Sky Blue
    skyBlueLight: '#6BA8FF',  // Lighter Sky Blue
    skyBluePale: '#E8F4FF',   // Very pale sky blue
    milkWhite: '#F8F9FA',     // Milk White
    pureWhite: '#FFFFFF',
    textDark: '#1A2B3C',      // Professional dark text
    textLight: '#5A6C7D',     // Professional light text
    border: '#E1E8F0',        // Light border
    accent: '#D4AF37'         // Gold accent
  };

  // Institutions at a Glance stats
  const institutionStats = [
    { number: "15+", label: "Total Institutions", icon: <Building className="w-6 h-6" />, color: colors.navy },
    { number: "25+", label: "Years of Establishment", icon: <Calendar className="w-6 h-6" />, color: colors.navyMedium },
    { number: "12+", label: "Streams Offered", icon: <BookOpen className="w-6 h-6" />, color: colors.skyBlue },
    { number: "12,000+", label: "Students Impacted", icon: <Users className="w-6 h-6" />, color: colors.skyBlue }
  ];

  // Institutions List - CORE SECTION
  const institutionsList = [
    {
      id: 1,
      name: "Adv. Shardulrao Sudhakarrao Jadhavar College of Law",
      type: "Legal Education Institute",
      established: "2005",
      description: "Premier law college offering comprehensive legal education with modern infrastructure, moot court facilities, and experienced faculty. Focuses on producing competent legal professionals with strong ethical foundations.",
  image: "/assets/images/hero1.png",   // ✅ UPDATED IMAGE PATH
      programs: ["LL.B.", "LL.M.", "Diploma Courses"],
      features: ["Free Legal Aid Centre", "Moot Court Excellence", "Industry Partnerships"],
      color: colors.navy,
      icon: <Scale className="w-5 h-5" />
    },
    {
      id: 2,
      name: "Jadhavar Group of Institutes",
      type: "Educational Network",
      established: "1998",
      description: "Leading educational group comprising multiple schools and colleges, maintaining excellence in academic standards while focusing on holistic student development and value-based education.",
      image: "/assets/images/campus.png",
      programs: ["Multiple Disciplines", "Professional Courses", "Vocational Training"],
      features: ["Quality Education", "Modern Infrastructure", "Student Support"],
      color: colors.navyMedium,
      icon: <School className="w-5 h-5" />
    },
    {
      id: 3,
      name: "Jadhavar Yuva Sansad (Youth Parliament)",
      type: "Youth Leadership Platform",
      established: "2016",
      description: "One of Maharashtra's largest youth parliament initiatives, training students in democratic processes, public speaking, and leadership skills through mock parliamentary sessions.",
      image: "/assets/images/yuva.png",
      programs: ["Leadership Training", "Public Speaking", "Policy Discussions"],
      features: ["8,000+ Participants", "National Recognition", "Leader Interactions"],
      color: colors.skyBlue,
      icon: <Users className="w-5 h-5" />
    },
    {
      id: 4,
      name: "Dr. Sudhakarrao Jadhavar Social & Educational Trust",
      type: "Charitable Trust",
      established: "2000",
      description: "Driving social change through educational initiatives, scholarships, and community development programs with a focus on empowering underprivileged sections of society.",
      image: "/assets/images/se.png",
      programs: ["Scholarships", "Community Projects", "Educational Outreach"],
      features: ["500+ Scholarships", "Rural Development", "Women Empowerment"],
      color: colors.navy,
      icon: <Heart className="w-5 h-5" />
    },
    {
      id: 5,
      name: "Jadhavar Hotel and Developers Pvt. Ltd.",
      type: "Corporate Enterprise",
      established: "2010",
      description: "Diversified business enterprise contributing to economic development while maintaining strong corporate social responsibility initiatives in education and community welfare.",
      image: "/assets/images/hotel.png",
      programs: ["Hospitality", "Real Estate", "CSR Initiatives"],
      features: ["Job Creation", "Economic Contribution", "Social Responsibility"],
      color: colors.navyMedium,
      icon: <Briefcase className="w-5 h-5" />
    },
    {
      id: 6,
      name: "Shardulrao Sudhakarrao Jadhavar Associates",
      type: "Legal Firm",
      established: "2008",
      description: "Renowned legal practice specializing in constitutional law, civil rights, and public interest litigation, providing quality legal services while mentoring young legal professionals.",
      image: "/assets/images/firm.png",
      programs: ["Legal Practice", "Internships", "Pro Bono Services"],
      features: ["Expert Legal Counsel", "Mentorship Program", "Social Justice Focus"],
      color: colors.skyBlue,
      icon: <Landmark className="w-5 h-5" />
    }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Educational Institutions | Adv. Shardul Jadhavar | Vice-President</title>
        <meta 
          name="description" 
          content="Explore the institutions under the leadership of Adv. Shardul Jadhavar - premier educational establishments dedicated to excellence, values, and student success."
        />
        <meta name="keywords" content="Jadhavar educational institutions, law colleges Pune, youth parliament, educational trusts, Vice President portfolio, institutional leadership" />
        <link rel="canonical" href="https://www.jadhavar-law.edu.in/institutions" />
        <style>{`
          /* Custom responsive margin from top */
          @media (max-width: 640px) {
            .page-top-margin {
              margin-top: 2rem;
            }
          }
          @media (min-width: 641px) and (max-width: 1024px) {
            .page-top-margin {
              margin-top: 2.5rem;
            }
          }
          @media (min-width: 1025px) {
            .page-top-margin {
              margin-top: 3rem;
            }
          }
        `}</style>
      </Helmet>

      {/* Main Container with Top Margin */}
      <div className="page-top-margin">
        
        {/* SECTION 1 — PAGE HEADER (Identity) */}
        <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center gap-3 mb-6">
                  <div className="h-px w-16 bg-gradient-to-r from-blue-600 to-skyBlue-500"></div>
                  <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Institutional Portfolio
                  </div>
                  <div className="h-px w-16 bg-gradient-to-r from-skyBlue-500 to-blue-600"></div>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Institutions Under <span className="text-blue-700">Leadership</span>
                </h1>
                <p className="mt-6 text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
                  A distinguished portfolio of premier educational institutions, trusts, and initiatives 
                  built on a legacy of academic excellence, values-based education, and transformative social impact.
                </p>
              </div>

              {/* Stats Cards - Trust Indicators */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16"
              >
                {institutionStats.map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className="bg-white border border-blue-100 rounded-xl p-4 sm:p-6 text-center hover:border-blue-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div 
                      className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg mb-3 sm:mb-4 mx-auto"
                      style={{ background: stat.color }}
                    >
                      <div className="text-white">{stat.icon}</div>
                    </div>
                    <div 
                      className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2"
                      style={{ color: stat.color }}
                    >
                      {stat.number}
                    </div>
                    <div className="text-sm sm:text-base text-gray-600 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — INSTITUTIONS LIST (CORE SECTION) */}
        <section className="py-16 bg-gradient-to-b from-blue-50/50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="mb-12 text-center">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-3 rounded-full mb-4">
                  <Trophy className="w-5 h-5" />
                  <span className="font-semibold">Premier Institutions & Initiatives</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  A Network of <span className="text-blue-700">Excellence</span>
                </h2>
                <p className="text-gray-600 max-w-3xl mx-auto px-4">
                  Each institution represents a unique commitment to excellence, innovation, 
                  and meaningful impact in education and community development.
                </p>
              </div>

              <div className="space-y-6 sm:space-y-8">
                {institutionsList.map((institution, index) => (
                  <motion.div
                    key={institution.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-xl overflow-hidden border border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300 mx-2 sm:mx-0 hover:-translate-y-1"
                  >
                    <div className="flex flex-col lg:flex-row">
                      {/* Left - Institution Image */}
                      {/* Left - Institution Image */}
<div className="lg:w-1/3 relative">
  <div className="relative h-56 sm:h-64 lg:h-full overflow-hidden">

    {/* REAL IMAGE */}
    <img
      src={institution.image}
      alt={institution.name}
      className="w-full h-full object-cover"
    />

    {/* DARK GRADIENT OVERLAY */}
    <div
      className="absolute inset-0"
      style={{
        background: `linear-gradient(to top, ${institution.color}99, transparent)`
      }}
    />

    {/* ICON OVER IMAGE */}
   

  </div>
</div>


                      {/* Right - Information */}
                      <div className="lg:w-2/3 p-4 sm:p-6 lg:p-8">
                        <div className="mb-4">
                          <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                            <div>
                              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2">
                                {institution.name}
                              </h3>
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                                <span 
                                  className="px-3 py-1 rounded-full text-xs sm:text-sm font-medium w-fit text-white"
                                  style={{ background: institution.color }}
                                >
                                  {institution.type}
                                </span>
                                <span className="text-gray-500 text-xs sm:text-sm bg-blue-50 px-3 py-1 rounded-full">
                                  Est. {institution.established}
                                </span>
                              </div>
                            </div>
                          </div>

                          <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                            {institution.description}
                          </p>

                          {/* Programs & Features */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                                <BookOpen className="w-4 h-4" style={{ color: institution.color }} />
                                Programs Offered
                              </h4>
                              <div className="space-y-2">
                                {institution.programs.map((program, i) => (
                                  <div key={i} className="flex items-center gap-2">
                                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: institution.color }} />
                                    <span className="text-gray-600 text-xs sm:text-sm">{program}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2 text-sm sm:text-base">
                                <AwardIcon className="w-4 h-4" style={{ color: institution.color }} />
                                Key Features
                              </h4>
                              <div className="space-y-2">
                                {institution.features.map((feature, i) => (
                                  <div key={i} className="flex items-center gap-2">
                                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: institution.color }} />
                                    <span className="text-gray-600 text-xs sm:text-sm">{feature}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* View Details Link */}
                          <div className="pt-3 sm:pt-4 border-t border-blue-100">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="text-xs sm:text-sm text-gray-500">
                                Under the leadership of Adv. Shardul Jadhavar
                              </div>
                              <button 
                                className="flex items-center gap-2 font-medium text-sm sm:text-base hover:gap-3 transition-all"
                                style={{ color: institution.color }}
                              >
                                <span>View Details</span>
                                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 — ACADEMIC PHILOSOPHY */}
        <section className="py-16 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-3 rounded-full text-sm font-semibold mb-6">
                  <Target className="w-5 h-5" />
                  Educational Vision & Philosophy
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 px-4">
                  Foundations of <span className="text-blue-700">Institutional Excellence</span>
                </h2>
                <p className="text-gray-600 text-center max-w-3xl mx-auto px-4">
                  Guiding principles that shape every institution under this leadership
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 px-4 sm:px-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white border border-blue-100 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl mb-4 mx-auto">
                    <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Academic Excellence</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Providing world-class education that combines theoretical knowledge with practical application
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white border border-blue-100 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl mb-4 mx-auto">
                    <Shield className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Value-Based Education</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Developing not just professionals, but responsible citizens with strong ethical foundations
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                  className="bg-white border border-blue-100 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl mb-4 mx-auto">
                    <Heart className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Social Impact</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Creating institutions that contribute meaningfully to community development and social progress
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="mt-12 p-6 sm:p-8 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-2xl mx-4 sm:mx-0"
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full mb-4">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-gray-700 text-base sm:text-lg italic mb-4">
                    "Education is not just about acquiring knowledge; it's about building character, fostering critical thinking, 
                    and preparing individuals to contribute meaningfully to society. Our institutions are built on this fundamental belief."
                  </p>
                  <div className="text-center">
                    <div className="text-blue-700 font-semibold text-sm sm:text-base">
                      — Adv. Shardul Jadhavar, Vice-President
                    </div>
                    <div className="text-gray-500 text-xs sm:text-sm mt-1">
                      Guiding Vision for Institutional Development
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 5 — CLOSING TRUST STATEMENT */}
        <section className="py-16 bg-gradient-to-b from-white to-blue-50/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-6 sm:p-8 bg-gradient-to-br from-white to-blue-50 border border-blue-100 rounded-2xl shadow-lg mx-2 sm:mx-0"
              >
                <div className="inline-flex items-center gap-3 mb-6 flex-col sm:flex-row">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-2 sm:mt-0">
                    Institutional Commitment to Excellence
                  </h3>
                </div>
                
                <p className="text-lg sm:text-xl text-gray-600 mb-8 px-2 sm:px-0 leading-relaxed">
                  Every institution under this leadership is built on a foundation of discipline, 
                  strong values, and unwavering commitment to student success and societal contribution.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                  <div className="p-3 sm:p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                    <div className="font-bold text-blue-700 mb-1 sm:mb-2 text-sm sm:text-base">Discipline</div>
                    <div className="text-xs sm:text-sm text-gray-600">Structured learning environment & academic rigor</div>
                  </div>
                  <div className="p-3 sm:p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                    <div className="font-bold text-blue-700 mb-1 sm:mb-2 text-sm sm:text-base">Values</div>
                    <div className="text-xs sm:text-sm text-gray-600">Ethical and moral foundation for life</div>
                  </div>
                  <div className="p-3 sm:p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                    <div className="font-bold text-blue-700 mb-1 sm:mb-2 text-sm sm:text-base">Excellence</div>
                    <div className="text-xs sm:text-sm text-gray-600">Uncompromising commitment to quality</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-t border-blue-200">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-wrap justify-center gap-6 sm:gap-8 items-center">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-700">25+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Years of Leadership</div>
                </div>
                <div className="h-6 sm:h-8 w-px bg-gradient-to-b from-transparent via-blue-300 to-transparent hidden sm:block"></div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-700">100%</div>
                  <div className="text-xs sm:text-sm text-gray-600">Accredited Institutions</div>
                </div>
                <div className="h-6 sm:h-8 w-px bg-gradient-to-b from-transparent via-blue-300 to-transparent hidden sm:block"></div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-700">12,000+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Successful Alumni</div>
                </div>
                <div className="h-6 sm:h-8 w-px bg-gradient-to-b from-transparent via-blue-300 to-transparent hidden sm:block"></div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-700">15+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Institutions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
import React, { useState, useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { 
  GraduationCap,
  Shield,
  Quote,
  CheckCircle,
  Users,
  BookOpen,
  Target,
  UserCheck,
  Building,
  Scale,
  Briefcase,
  Heart,
  Lightbulb,
  ChevronRight,
  UserCog,
  TargetIcon,
  Brain,
  Rocket,
  Sparkles,
  Crown,
  School,
  Gem,
  Trophy,
  Briefcase as CaseIcon,
  UserPlus,
  Target as TargetGoal,
  Award as AchievementIcon,
  Star,
  ArrowRight,
  BookMarked,
  Globe,
  Award
} from 'lucide-react'
import { motion } from 'framer-motion'

export default function AboutShardul() {
  const [inView, setInView] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px'
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  // Enhanced Color constants with more navy blue
  const colors = {
    navy: '#00264D',          // Dark Navy Blue - Primary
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
    accentGold: '#D4AF37',    // Subtle gold for accents
    border: '#E1E8F0',        // Light border
    shadowLight: 'rgba(0, 38, 77, 0.05)',
    shadowMedium: 'rgba(0, 38, 77, 0.1)',
    shadowDark: 'rgba(0, 38, 77, 0.15)',
    gradientNavy: 'linear-gradient(135deg, #00264D 0%, #001A33 100%)',
    gradientNavyLight: 'linear-gradient(135deg, #1A365D 0%, #00264D 100%)',
    gradientBlue: 'linear-gradient(135deg, #4A90E2 0%, #2D436B 100%)'
  }

  const timelineJourney = [
    {
      year: "Early Years",
      title: "Foundations of Excellence",
      description: "Groomed under the tutelage of Dr. Sudhakarrao Jadhavar, learning the core values of integrity, perseverance, and educational excellence from childhood.",
      icon: <School className="h-6 w-6" />,
      color: colors.navy
    },
    {
      year: "Student Leader",
      title: "Emerging Leadership",
      description: "Demonstrated exceptional leadership qualities during academic years, organizing events and representing student interests with maturity beyond years.",
      icon: <UserCog className="h-6 w-6" />,
      color: colors.navyMedium
    },
    {
      year: "Professional Growth",
      title: "Legal & Educational Integration",
      description: "Combined legal expertise with educational vision, contributing to curriculum development and institutional excellence.",
      icon: <Scale className="h-6 w-6" />,
      color: colors.navyLight
    },
    {
      year: "Current Role",
      title: "Vice President & Secretary",
      description: "Leading strategic initiatives, driving innovation in legal education, and shaping the future of integrated law programs.",
      icon: <Crown className="h-6 w-6" />,
      color: colors.skyBlue
    }
  ]

  const leadershipValues = [
    {
      title: "Visionary Approach",
      description: "Combining legal expertise with educational innovation to create transformative learning experiences",
      icon: <TargetIcon className="h-6 w-6" />,
      color: colors.navy
    },
    {
      title: "Student-Centric",
      description: "Prioritizing student success through personalized mentoring and holistic development programs",
      icon: <Users className="h-6 w-6" />,
      color: colors.navyMedium
    },
    {
      title: "Innovative Thinking",
      description: "Pioneering new methodologies in legal education and institutional management",
      icon: <Brain className="h-6 w-6" />,
      color: colors.navy
    },
    {
      title: "Legacy Building",
      description: "Carrying forward the family tradition of educational excellence while adding new dimensions",
      icon: <Gem className="h-6 w-6" />,
      color: colors.navyMedium
    }
  ]

  const achievements = [
    {
      title: "Educational Transformation",
      description: "Revolutionized integrated law curriculum with practical learning components",
      icon: <BookOpen className="h-8 w-8" />,
      count: "100+",
      suffix: "Programs Enhanced",
      bgColor: colors.navy
    },
    {
      title: "Mentorship Excellence",
      description: "Personally mentored students into successful legal professionals",
      icon: <UserPlus className="h-8 w-8" />,
      count: "100+",
      suffix: "Students Mentored",
      bgColor: colors.navyMedium
    },
    {
      title: "Strategic Leadership",
      description: "Led expansion of educational facilities and digital infrastructure",
      icon: <TargetGoal className="h-8 w-8" />,
      count: "15+",
      suffix: "Initiatives Led",
      bgColor: colors.navy
    },
    {
      title: "Industry Integration",
      description: "Established partnerships with law firms and corporate houses",
      icon: <CaseIcon className="h-8 w-8" />,
      count: "50+",
      suffix: "Partnerships",
      bgColor: colors.navyMedium
    }
  ]

  const philosophy = [
    {
      quote: "True leadership is about empowering others to discover their potential and achieve excellence beyond their imagination.",
      point: "Believes in servant leadership and collaborative growth",
      icon: <Users className="h-6 w-6" />,
      color: colors.navy
    },
    {
      quote: "Education should not just fill minds with information, but ignite hearts with passion and purpose.",
      point: "Focuses on holistic development of students",
      icon: <Heart className="h-6 w-6" />,
      color: colors.navyMedium
    },
    {
      quote: "The journey from student to leader is paved with continuous learning, humility, and unwavering commitment to values.",
      point: "Emphasizes lifelong learning and ethical foundation",
      icon: <GraduationCap className="h-6 w-6" />,
      color: colors.navy
    }
  ]

  const stats = [
    { value: "25+", label: "Years Experience", color: colors.navy },
    { value: "100+", label: "Students Mentored", color: colors.navyMedium },
    { value: "50+", label: "Industry Partners", color: colors.navy },
    { value: "15+", label: "Leadership Awards", color: colors.navyMedium }
  ]

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <>
      <Helmet>
        <title>About Shardul Jadhavar - Leadership Journey & Vision | Vice President</title>
        <meta 
          name="description" 
          content="Explore the inspiring journey of Adv. Shardulrao Jadhavar - from early grooming under Dr. Sudhakarrao Jadhavar to becoming Vice President. Discover his leadership style, vision, and commitment to educational excellence."
        />
        <meta name="keywords" content="Shardul Jadhavar leadership, educational journey, Vice President profile, legal education leader, student to leader transformation, mentorship story" />
        <meta property="og:title" content="About Shardul Jadhavar - From Student to Vice President: An Inspiring Leadership Journey" />
        <meta property="og:description" content="Witness the remarkable transformation from student to educational leader. Learn about Shardul Jadhavar's vision, values, and contributions to legal education." />
        <meta property="og:type" content="profile" />
        <link rel="canonical" href="https://www.jadhavar-law.edu.in/about-shardul" />
      </Helmet>

      {/* SECTION 1 — HERO / IDENTITY */}
     <motion.section
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
  className="relative py-16 md:py-24 bg-white overflow-hidden"
>
  {/* Decorative accents (soft & light for white bg) */}
  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600" />
  <div className="absolute top-20 right-10 w-64 h-64 bg-blue-100 rounded-full opacity-40 blur-3xl" />
  <div className="absolute bottom-20 left-10 w-48 h-48 bg-blue-200 rounded-full opacity-30 blur-3xl" />

  <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">

        {/* ================= LEFT IMAGE + STATS ================= */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-32 h-32 border-2 border-blue-200 rounded-lg" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-blue-300 rounded-lg" />

            <div className="relative rounded-lg overflow-hidden shadow-2xl border border-gray-200 bg-white">
              <img
                src="/assets/images/mentorship.png"
                alt="Adv. Shardulrao Sudhakarrao Jadhavar"
                className="w-full h-auto"
              />

              {/* Image caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white/95 via-white/80 to-transparent p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">
                      Vice President & Secretary
                    </h4>
                    <p className="text-sm text-gray-600">
                      Leading with Vision & Values
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white border border-gray-200 rounded-lg p-4 shadow hover:shadow-lg transition-all duration-300"
              >
                <span className="text-2xl font-bold text-blue-700">
                  {stat.value}
                </span>
                <p className="text-sm text-gray-600 mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ================= RIGHT CONTENT ================= */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4 border border-blue-200">
            <Sparkles className="h-4 w-4" />
            Leadership Journey
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-blue-700">Adv. Shardulrao</span>
            <br />
            <span>Sudhakarrao Jadhavar</span>
          </h1>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-blue-700 mb-4 border-l-4 border-blue-600 pl-4">
              From Student to Vice President: An Inspiring Leadership Odyssey
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              A testament to dedication, learning, and transformative leadership in education.
              Groomed under the mentorship of Dr. Sudhakarrao Jadhavar, Shardul embodies the perfect
              blend of traditional values and modern educational leadership.
            </p>
          </div>

          <div className="space-y-4">
            {[
              "25+ Years of Educational Leadership Experience",
              "Visionary Approach to Legal Education",
              "Proven Track Record of Institutional Excellence",
              "Commitment to Student Success & Development",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-white" />
                </div>
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 pt-6 border-t border-gray-200"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center">
                <Scale className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">
                  Legal & Educational Leader
                </h4>
                <p className="text-sm text-gray-600">
                  Transforming legal education through innovation & integrity
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </div>
  </div>
</motion.section>


      {/* SECTION 2 — EXECUTIVE SUMMARY */}
      <section className="py-16" style={{ background: colors.gradientNavyLight }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 relative pb-4">
              <span className="relative inline-block">
                Leadership Role & Institutional Responsibility
                <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-skyBlue-500 to-blue-600 transform translate-y-2"></span>
              </span>
            </h2>
            <div className="space-y-6 text-blue-100 text-lg">
              <p>
                As Vice President & Secretary of Jadhavar Group of Institutes, Shardul Jadhavar oversees 
                strategic direction, academic excellence, and institutional development across multiple 
                educational campuses.
              </p>
              <p>
                His educational philosophy emphasizes holistic development, combining rigorous academic 
                standards with values-based learning to prepare students for both professional success 
                and meaningful contribution to society.
              </p>
              <p>
                Responsible for maintaining the legacy of educational excellence while driving innovation 
                in curriculum, faculty development, and student welfare initiatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — EARLY LIFE & MENTORSHIP */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-[#00264D] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 border border-blue-700">
                <Heart className="h-4 w-4" />
                Foundations of Excellence
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#001A33] mb-4">
                Groomed Under <span className="text-[#00264D]">Excellence</span>
              </h2>
              <p className="text-[#2D436B] max-w-2xl mx-auto">
                Learning from the legacy of Dr. Sudhakarrao Jadhavar, building a foundation of integrity and service
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 border border-blue-100 hover:shadow-lg transition-all duration-300 border-2"
                style={{ borderColor: colors.navyLight }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#00264D] to-[#1A365D] rounded-lg flex items-center justify-center">
                    <GraduationCap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#001A33]">Early Foundations</h3>
                    <p className="text-[#2D436B]">Values, Integrity & Service</p>
                  </div>
                </div>
                <p className="text-[#2D436B] mb-6">
                  From an early age, Shardul was immersed in an environment of educational excellence, learning firsthand from his father, Dr. Sudhakarrao Jadhavar. This unique upbringing provided a deep understanding of educational philosophy, institutional management, and value-based leadership.
                </p>
                <div className="space-y-3">
                  {[
                    "Imbibed core values of integrity and service",
                    "Learned institutional management through observation",
                    "Developed passion for educational transformation",
                    "Understood the importance of student-centric approach"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-gradient-to-br from-[#00264D] to-[#1A365D] rounded-full flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                      <span className="text-[#2D436B]">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative rounded-xl overflow-hidden shadow-xl"
                style={{ background: colors.gradientNavy }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-blue-800/10" />
                <div className="relative p-6 text-white">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                      <Quote className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Dr. Sudhakarrao Jadhavar</h3>
                      <p className="text-blue-200">Mentor, Guide & Inspiration</p>
                    </div>
                  </div>
                  <blockquote className="text-lg italic mb-6">
                    "The foundation of true leadership is built on values, perseverance, and a commitment to serve others."
                  </blockquote>
                  <div className="pt-6 border-t border-white/20">
                    <p className="text-blue-200">
                      A legacy of educational excellence that continues to inspire generations of leaders
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — LEADERSHIP JOURNEY TIMELINE */}
      <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-[#00264D] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                <Star className="h-4 w-4" />
                Leadership Timeline
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#001A33] mb-4">
                The <span className="text-[#00264D]">Transformation Journey</span>
              </h2>
              <p className="text-[#2D436B] max-w-2xl mx-auto">
                A remarkable evolution from student to educational leader, marked by continuous growth and achievement
              </p>
            </div>

            <div className="relative">
              {/* Timeline Connector */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#00264D] via-[#1A365D] to-[#4A90E2] opacity-20"></div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {timelineJourney.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div 
                      className="h-full rounded-xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                      style={{
                        background: `linear-gradient(135deg, ${item.color}15, ${item.color}05)`,
                        border: `2px solid ${item.color}30`
                      }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div 
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ background: item.color }}
                        >
                          <div className="text-white">{item.icon}</div>
                        </div>
                        <span className="font-semibold" style={{ color: item.color }}>{item.year}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#001A33] mb-3">{item.title}</h3>
                      <p className="text-[#2D436B] text-sm">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — LEADERSHIP PHILOSOPHY & VALUES */}
      <section className="py-16 bg-[#001A33]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-3 rounded-full mb-4">
                <Award className="h-5 w-5" />
                <span className="font-semibold">Core Values</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                <span className="text-blue-300">Leadership</span> Philosophy & Values
              </h2>
              <p className="text-blue-200 max-w-2xl mx-auto">
                Guiding principles that shape vision and inspire transformation
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {leadershipValues.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div 
                    className="h-full rounded-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 backdrop-blur-sm"
                    style={{
                      background: `linear-gradient(135deg, ${value.color}20, ${value.color}10)`,
                      border: `1px solid ${value.color}30`
                    }}
                  >
                    <div 
                      className="inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 group-hover:scale-110 transition-transform"
                      style={{ background: value.color }}
                    >
                      <div className="text-white">{value.icon}</div>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3">{value.title}</h3>
                    <p className="text-blue-200 text-sm leading-relaxed">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — KEY ACHIEVEMENTS & IMPACT */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-[#001A33] mb-4">
                Key <span className="text-[#00264D]">Achievements</span> & Impact
              </h2>
              <p className="text-[#2D436B] max-w-2xl mx-auto">
                Measurable impact across educational transformation and leadership excellence
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="rounded-xl p-6 hover:shadow-2xl transition-all duration-300 text-center transform hover:-translate-y-2"
                  style={{
                    background: `linear-gradient(135deg, ${achievement.bgColor}10, ${achievement.bgColor}05)`,
                    border: `2px solid ${achievement.bgColor}30`
                  }}
                >
                  <div 
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 mx-auto"
                    style={{ background: achievement.bgColor }}
                  >
                    <div className="text-white">{achievement.icon}</div>
                  </div>
                  <div className="text-3xl font-bold mb-2" style={{ color: achievement.bgColor }}>{achievement.count}</div>
                  <h3 className="text-lg font-bold text-[#001A33] mb-2">{achievement.title}</h3>
                  <p className="text-[#2D436B] text-sm mb-2">{achievement.description}</p>
                  <p className="font-medium text-sm" style={{ color: achievement.bgColor }}>{achievement.suffix}</p>
                </motion.div>
              ))}
            </div>

            {/* Additional Metrics */}
            <div className="mt-12 bg-gradient-to-r from-[#00264D] to-[#1A365D] rounded-2xl p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-white mb-2">25+</div>
                  <div className="text-blue-200 text-sm">Years of Excellence</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2">15+</div>
                  <div className="text-blue-200 text-sm">Campuses Managed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2">500+</div>
                  <div className="text-blue-200 text-sm">Faculty Developed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-2">50+</div>
                  <div className="text-blue-200 text-sm">National Recognitions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — PHILOSOPHY / QUOTES */}
      <section className="py-16 bg-gradient-to-b from-[#001A33] to-[#00264D]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="rounded-2xl p-8 border border-blue-700/50 shadow-2xl bg-gradient-to-br from-blue-900/20 to-blue-950/20 backdrop-blur-sm">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-3 rounded-full mb-4">
                  <BookMarked className="h-5 w-5" />
                  <span className="font-semibold">Leadership Philosophy</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Words of <span className="text-blue-300">Wisdom</span>
                </h2>
                <p className="text-blue-200 max-w-2xl mx-auto">
                  Insights that guide educational leadership and institutional excellence
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {philosophy.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="rounded-xl p-6 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-800/10 to-blue-900/10 border border-blue-700/30"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ background: item.color }}
                      >
                        <div className="text-white">{item.icon}</div>
                      </div>
                      <div className="w-8 h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full" />
                    </div>
                    <p className="text-blue-100 mb-4 italic">"{item.quote}"</p>
                    <div className="flex items-center gap-2 pt-4 border-t border-blue-700/30">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <span className="text-blue-300 text-sm font-medium">{item.point}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — CURRENT ROLE & FUTURE VISION */}
     <section className="py-16 relative overflow-hidden bg-white">
  {/* Soft background pattern */}
  <div className="absolute inset-0 bg-[url('/assets/pattern.svg')] opacity-5"></div>

  <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto text-center">

      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-blue-600 px-8 py-4 rounded-full mb-6 shadow-lg">
        <Rocket className="h-6 w-6 text-white" />
        <span className="font-bold text-white text-lg">
          Continuing the Legacy
        </span>
      </div>

      {/* Heading */}
      <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
        Leading the Future of Legal Education
      </h3>

      {/* Description */}
      <div className="space-y-6 text-gray-700 text-lg mb-10">
        <p>
          As we move forward, the focus remains on creating an educational ecosystem
          that combines academic rigor with practical excellence, preparing students
          not just for careers but for meaningful contributions to society.
        </p>
        <p>
          The vision is to expand access to quality legal education while maintaining
          the highest standards of integrity, innovation, and student-centric development.
        </p>
        <p className="font-medium text-gray-900">
          Under this leadership, the Jadhavar Group continues its commitment to excellence,
          building on a legacy of educational transformation while embracing new opportunities
          for growth and impact.
        </p>
      </div>

      {/* Stats Card */}
      <div className="bg-blue-50 rounded-2xl p-8 border border-blue-200 shadow-sm">
        <div className="flex flex-wrap justify-center items-center gap-8">

          <div className="text-center">
            <div className="text-4xl font-bold text-blue-700 mb-2">25+</div>
            <div className="text-gray-600">Years Leadership</div>
          </div>

          <div className="h-12 w-px bg-gray-300"></div>

          <div className="text-center">
            <div className="text-4xl font-bold text-blue-700 mb-2">15+</div>
            <div className="text-gray-600">Campuses</div>
          </div>

          <div className="h-12 w-px bg-gray-300"></div>

          <div className="text-center">
            <div className="text-4xl font-bold text-blue-700 mb-2">100+</div>
            <div className="text-gray-600">Initiatives Led</div>
          </div>

          <div className="h-12 w-px bg-gray-300"></div>

          <div className="text-center">
            <div className="text-4xl font-bold text-blue-700 mb-2">10,000+</div>
            <div className="text-gray-600">Students Impacted</div>
          </div>

        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
        className="mt-10"
      >
    
      </motion.div>

    </div>
  </div>
</section>

    </>
  )
}
import React from 'react';
import {
  Users,
  BookOpen,
  Award,
  Briefcase,
  Heart,
  TrendingUp,
  Globe,
  Shield,
  Star,
  Zap,
  Lightbulb,
  Calendar,
  MapPin,
  ChevronRight,
  Quote,
  UserCheck,
  Brain,
  Sparkles
} from 'lucide-react';

const YouthPrograms = () => {

  const programs = [
    {
      id: 1,
      title: "Legal Awareness Workshops",
      icon: <Shield className="h-6 w-6" />,
      description: "Interactive workshops about legal rights, constitutional provisions, and basic legal procedures.",
      features: ["Fundamental Rights & Duties", "Cyber Law Awareness", "Consumer Protection", "Employment Rights"],
      target: "Students (15-25 years)",
      duration: "2-3 Hours",
      participants: "50-100"
    },
    {
      id: 2,
      title: "Career Guidance Sessions",
      icon: <Briefcase className="h-6 w-6" />,
      description: "Career counseling focusing on law, civil services, and allied professions.",
      features: ["Law Career Pathways", "Civil Services Preparation", "Skill Development", "Internship Opportunities"],
      target: "College Students",
      duration: "3 Hours",
      participants: "30-50"
    },
    {
      id: 3,
      title: "Leadership Development",
      icon: <Award className="h-6 w-6" />,
      description: "Programs to cultivate leadership qualities and public speaking skills.",
      features: ["Public Speaking", "Debate Competitions", "Community Leadership", "Decision Making"],
      target: "Youth Leaders (18-30)",
      duration: "Full Day",
      participants: "20-40"
    },
    {
      id: 4,
      title: "Social Justice Initiatives",
      icon: <Heart className="h-6 w-6" />,
      description: "Engaging youth in social justice activities and community service.",
      features: ["Legal Aid Clinics", "Community Outreach", "Awareness Campaigns", "Volunteer Programs"],
      target: "All Youth Groups",
      duration: "Ongoing",
      participants: "100+"
    },
    {
      id: 5,
      title: "Digital Empowerment",
      icon: <Zap className="h-6 w-6" />,
      description: "Training on digital literacy, online safety, and technology for social good.",
      features: ["Digital Literacy", "Online Security", "Tech for Change", "E-Governance"],
      target: "Rural & Urban Youth",
      duration: "4 Hours",
      participants: "40-80"
    },
    {
      id: 6,
      title: "Entrepreneurship Support",
      icon: <TrendingUp className="h-6 w-6" />,
      description: "Guidance for young entrepreneurs with legal and business mentorship.",
      features: ["Startup Legal Help", "Business Registration", "Funding Awareness", "Mentorship"],
      target: "Aspiring Entrepreneurs",
      duration: "Full Day",
      participants: "25-50"
    }
  ];

  const impactStats = [
    { value: '5,000+', label: 'Youth Impacted', icon: <Users className="w-5 h-5" /> },
    { value: '50+', label: 'Workshops', icon: <BookOpen className="w-5 h-5" /> },
    { value: '15+', label: 'Years Experience', icon: <Calendar className="w-5 h-5" /> },
    { value: '95%', label: 'Satisfaction', icon: <Star className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-[#FFFCF7] text-[#1E293B]">

      {/* ================= HERO SECTION (PLAIN BOTTOM) ================= */}
      <div className="relative bg-gradient-to-br from-[#0A192F] via-[#0F3460] to-[#162447]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-white" />
            <span className="text-sm text-white">Empowering Future Leaders</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Youth Empowerment
            <span className="block text-[#E0F2FE] text-2xl md:text-4xl font-normal mt-3">
              Programs & Initiatives
            </span>
          </h1>

          <p className="text-white/90 max-w-3xl mx-auto text-lg leading-relaxed">
            Transforming young minds through legal awareness, career guidance,
            leadership development, and social responsibility.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-14">
            {impactStats.map((stat, idx) => (
              <div key={idx} className="bg-white/10 rounded-xl p-5">
                <div className="flex justify-center mb-2">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* PROGRAMS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, idx) => (
            <div
              key={program.id}
              className="bg-white rounded-xl border border-[#EDE7DE] p-6"
            >
              <div className="flex justify-between mb-4">
                <div className="p-3 bg-[#E8EEFF] rounded-xl text-[#0A192F]">
                  {program.icon}
                </div>
                <div className="text-right text-xs text-[#475569]">
                  <div className="font-medium">{program.target}</div>
                  <div>{program.duration}</div>
                </div>
              </div>

              <h3 className="text-lg font-bold mb-2">{program.title}</h3>
              <p className="text-sm text-[#475569] mb-4">{program.description}</p>

              <ul className="space-y-1">
                {program.features.slice(0, 3).map((f, i) => (
                  <li key={i} className="flex text-sm text-[#475569]">
                    <ChevronRight className="w-4 h-4 mr-2 text-[#0A192F]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* VISION */}
        <div className="mt-20 bg-gradient-to-br from-[#0A192F] to-[#162447] text-white rounded-2xl p-8">
          <div className="flex items-start gap-4 mb-4">
            <Quote className="w-6 h-6 text-[#38BDF8]" />
            <h2 className="text-2xl font-bold">Empowering Future Leaders</h2>
          </div>
          <p className="text-white/90 max-w-3xl leading-relaxed">
            Our youth are not just the future; they are the present.
            Through structured programs we build awareness, leadership,
            and responsible citizenship.
          </p>
        </div>

        {/* ADDITIONAL INFO */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Expert Mentorship", icon: <Brain className="w-6 h-6" />, desc: "Guidance from experienced professionals" },
            { title: "Global Perspective", icon: <Globe className="w-6 h-6" />, desc: "Exposure to global best practices" },
            { title: "Community Impact", icon: <Heart className="w-6 h-6" />, desc: "Real-world social engagement" }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-[#EDE7DE] rounded-xl p-6">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-[#E8EEFF] rounded-lg text-[#0A192F]">
                  {item.icon}
                </div>
                <h3 className="font-bold">{item.title}</h3>
              </div>
              <p className="text-sm text-[#475569]">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default YouthPrograms;

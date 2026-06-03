import React from 'react';
import {
  Building, Award, Briefcase, Home, Film, Scale, Trophy,
  Globe, Heart, BookOpen, Castle, Zap, TrendingUp,
  Shield, Star, Clock, ChevronRight, GraduationCap,
  Brain, BarChart3, Users, School, Lightbulb, Target
} from 'lucide-react';

const LeadershipRoles = () => {

  const leadershipPositions = [
    {
      role: 'Vice-President',
      organization: 'Jadhavar Group of Institutes',
      icon: <Building />,
      description: 'Overseeing academic excellence and strategic development',
      years: '8 Years',
      impact: '10,000+ Students',
      keyAchievements: ['Established 5 new campuses', 'Improved results by 40%'],
      responsibilities: ['Strategic planning', 'Academic quality']
    },
    {
      role: 'President',
      organization: 'Educational & Social Trust',
      icon: <Award />,
      description: 'Leading philanthropic initiatives across rural Maharashtra',
      years: '12 Years',
      impact: '25,000+ Beneficiaries',
      keyAchievements: ['Built 3 community schools', '500+ scholarships provided'],
      responsibilities: ['Trust governance', 'Community development']
    },
    {
      role: 'Founder & Principal',
      organization: 'College of Law',
      icon: <Scale />,
      description: 'Premier legal education with modern curriculum',
      years: '6 Years',
      impact: '1,200+ Graduates',
      keyAchievements: ['100% placement record', 'NAAC A Grade'],
      responsibilities: ['Curriculum development', 'Faculty management']
    },
    {
      role: 'VP - Operations',
      organization: 'Hotel & Developers',
      icon: <Home />,
      description: 'Hospitality and real estate across western India',
      years: '10 Years',
      impact: '500+ Projects',
      keyAchievements: ['Expanded to 5 cities', 'Luxury hotel brand'],
      responsibilities: ['Operations management', 'Project oversight']
    },
    {
      role: 'Director & CCO',
      organization: 'Films & Real Estates',
      icon: <Film />,
      description: 'Entertainment production and commercial development',
      years: '7 Years',
      impact: '50+ Productions',
      keyAchievements: ['Award-winning documentaries', 'International collaborations'],
      responsibilities: ['Creative direction', 'Budget management']
    },
    {
      role: 'Managing Partner',
      organization: 'Legal Associates',
      icon: <Briefcase />,
      description: 'Full-service legal practice with diverse expertise',
      years: '15 Years',
      impact: '5,000+ Cases',
      keyAchievements: ['Supreme Court representation', 'Corporate law division'],
      responsibilities: ['Firm strategy', 'Client management']
    }
  ];

  const stats = [
    { label: 'Experience', value: '25+', unit: 'Years', icon: <Award /> },
    { label: 'Institutions', value: '15+', unit: 'Campuses', icon: <School /> },
    { label: 'Team', value: '500+', unit: 'Members', icon: <Users /> },
    { label: 'Placement', value: '95%', unit: 'Success', icon: <BarChart3 /> }
  ];

  const leadershipPrinciples = [
    { title: 'Ethical Governance', icon: <Shield />, desc: 'Integrity and transparency' },
    { title: 'Innovation', icon: <Zap />, desc: 'Continuous improvement' },
    { title: 'Stakeholder Value', icon: <Star />, desc: 'Sustainable growth' },
    { title: 'Growth Mindset', icon: <TrendingUp />, desc: 'Lifelong learning' }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">

      {/* HERO */}
      <section className="bg-[#0F172A] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center justify-center p-4 bg-sky-400/10 rounded-xl mb-6">
            <GraduationCap className="w-10 h-10 text-sky-300" />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Academic Leadership
            <span className="block text-sky-200 font-normal mt-2">
              Portfolio
            </span>
          </h1>

          <p className="text-sky-100/90 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed mb-10">
            Strategic leadership driving excellence across education,
            social development, law, hospitality, and business.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((s, i) => (
              <div key={i} className="bg-sky-400/10 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2 justify-center">
                  <span className="text-sky-300">{s.icon}</span>
                  <span className="text-xs text-sky-200">{s.label}</span>
                </div>
                <div className="text-xl sm:text-2xl font-bold">{s.value}</div>
                <div className="text-xs text-sky-200/70">{s.unit}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= GOVERNANCE ================= */}
<section className="mb-16 bg-white border border-[#E2E8F0] rounded-2xl p-8">
  <h2 className="text-3xl font-bold mb-8 text-[#0F172A] font-poppins">
    Governance & Institutional Responsibilities
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <div className="border rounded-xl p-6">
      <h3 className="font-semibold text-lg mb-2">Academic Advisory Board</h3>
      <p className="text-[#475569] text-sm">
        Oversight of curriculum quality, academic outcomes, and compliance.
      </p>
    </div>

    <div className="border rounded-xl p-6">
      <h3 className="font-semibold text-lg mb-2">Quality Assurance (NAAC)</h3>
      <p className="text-[#475569] text-sm">
        Institutional accreditation, audits, and continuous improvement.
      </p>
    </div>

    <div className="border rounded-xl p-6">
      <h3 className="font-semibold text-lg mb-2">Ethics & Compliance</h3>
      <p className="text-[#475569] text-sm">
        Governance policies, transparency, and ethical operations.
      </p>
    </div>
  </div>
</section>


      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-14">

        {/* ROLES */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">
            Executive Leadership Roles
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadershipPositions.map((p, i) => (
              <div key={i} className="bg-white rounded-xl border p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-[#E0F2FE] rounded-lg text-[#0369A1]">
                    {p.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{p.role}</h3>
                    <p className="text-sm text-[#0369A1]">{p.organization}</p>
                  </div>
                </div>

                <p className="text-sm text-[#475569] mb-4">
                  {p.description}
                </p>

                <div className="text-sm mb-3">
                  <strong>Impact:</strong> {p.impact}
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <ul className="space-y-1">
                    {p.keyAchievements.map((a, idx) => (
                      <li key={idx} className="flex items-start">
                        <ChevronRight className="w-4 h-4 mr-1 text-[#0369A1]" />
                        {a}
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-1">
                    {p.responsibilities.map((r, idx) => (
                      <li key={idx} className="flex items-start">
                        <ChevronRight className="w-4 h-4 mr-1 text-[#0F172A]" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
        {/* ================= PUBLIC ENGAGEMENT ================= */}
<section className="mb-16 bg-[#0F172A] rounded-2xl p-10 text-white">
  <h2 className="text-3xl font-bold mb-8 font-poppins">
    Public Engagement & Outreach
  </h2>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
    <div>
      <div className="text-3xl font-bold">150+</div>
      <div className="text-sm text-white/80">Guest Lectures</div>
    </div>

    <div>
      <div className="text-3xl font-bold">80+</div>
      <div className="text-sm text-white/80">Policy Panels</div>
    </div>

    <div>
      <div className="text-3xl font-bold">500+</div>
      <div className="text-sm text-white/80">Mentorship Sessions</div>
    </div>

    <div>
      <div className="text-3xl font-bold">200+</div>
      <div className="text-sm text-white/80">Community Programs</div>
    </div>
  </div>
</section>


        {/* PRINCIPLES */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">
            Leadership Principles
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadershipPrinciples.map((p, i) => (
              <div key={i} className="bg-white border rounded-xl p-6">
                <div className="p-3 bg-[#E0F2FE] inline-block rounded-lg mb-4 text-[#0369A1]">
                  {p.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-[#475569]">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FUTURE VISION */}
        <section className="bg-[#0F172A] rounded-2xl p-6 sm:p-10 text-white">
          <div className="text-center max-w-3xl mx-auto">
            <TrendingUp className="w-10 h-10 text-sky-300 mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Future Vision
            </h2>
            <p className="text-sky-100/90 text-sm sm:text-base">
              Building next-generation academic ecosystems with innovation,
              sustainability, and global collaboration.
            </p>
          </div>
        </section>

      </main>
    </div>
  );
};

export default LeadershipRoles;

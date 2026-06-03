import React from 'react';
import { Award, Trophy, Star, Shield, Target, Users, Globe, TrendingUp } from 'lucide-react';

const Awards = () => {
  const awardsData = [
    {
      id: 1,
      title: "Sardar Vallabhbhai Patel National Youth Award",
      organization: "Government of India, New Delhi",
      description: "National-level recognition for exceptional contributions to youth empowerment and social development",
      icon: <Trophy className="w-8 h-8 text-[#38BDF8]" />,
      year: "2023",
      highlight: true
    },
    {
      id: 2,
      title: "Young Dynamic Leader Award",
      organization: "National Youth Leadership Council",
      description: "Acknowledgment for dynamic leadership and innovative approaches in legal and social reforms",
      icon: <Star className="w-8 h-8 text-[#7DD3FC]" />,
      year: "2022"
    },
    {
      id: 3,
      title: "Adarsh Yuva Award",
      organization: "Solapur District Development Foundation",
      description: "Recognition for exemplary youth work and community development in Solapur district",
      icon: <Award className="w-8 h-8 text-[#BAE6FD]" />,
      year: "2021"
    },
    {
      id: 4,
      title: "Legal Excellence Award",
      organization: "Maharashtra Bar Council",
      description: "For outstanding contributions to legal practice and justice delivery system",
      icon: <Shield className="w-8 h-8 text-[#38BDF8]" />,
      year: "2020"
    },
    {
      id: 5,
      title: "Social Innovation Award",
      organization: "National Social Welfare Council",
      description: "For innovative approaches to community development and social welfare initiatives",
      icon: <Target className="w-8 h-8 text-[#7DD3FC]" />,
      year: "2019"
    },
    {
      id: 6,
      title: "Youth Mentor Excellence Award",
      organization: "Indian Youth Federation",
      description: "Recognition for exceptional mentorship and guidance to young professionals",
      icon: <Users className="w-8 h-8 text-[#BAE6FD]" />,
      year: "2018"
    }
  ];

  const highlightsData = [
    {
      title: "National Recognition",
      description: "Sardar Vallabhbhai Patel Award is among India's highest youth honors",
      icon: <Globe className="w-6 h-6" />
    },
    {
      title: "Youth Leadership",
      description: "Consistent recognition for empowering and mentoring young individuals",
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: "Community Impact",
      description: "Awards reflect tangible impact on local and national development",
      icon: <Target className="w-6 h-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFFCF7] pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-3 bg-[#38BDF8]/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-[#38BDF8]/20">
            <Award className="w-5 h-5 text-[#38BDF8]" />
            <span className="text-sm font-medium text-[#0A192F]">Prestigious Recognitions</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A192F] mb-4">
            Adv. Shardul Sudhakarrao Jadhavar
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-[#38BDF8] via-[#7DD3FC] to-[#BAE6FD] mx-auto mb-6"></div>
          <p className="text-lg text-[#475569] max-w-3xl mx-auto">
            Distinguished legal practitioner and youth leader recognized nationally for exemplary contributions
          </p>
        </div>

        {/* Awards & Recognition Heading */}
        <div className="text-center mb-16 bg-gradient-to-r from-[#0A192F] to-[#172A45] rounded-2xl p-8 md:p-12 text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Awards & Recognition
          </h2>
          <p className="text-[#BAE6FD] text-lg max-w-2xl mx-auto">
            Building national-level trust through prestigious recognitions and honors
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {awardsData.map((award) => (
            <div
              key={award.id}
              className={`bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl border ${
                award.highlight 
                  ? 'border-[#38BDF8] border-2 transform hover:-translate-y-2' 
                  : 'border-[#EDE7DE] hover:border-[#38BDF8]/30'
              } hover:scale-[1.02]`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${
                    award.highlight ? 'bg-[#38BDF8]/20' : 'bg-[#FAF6F1]'
                  }`}>
                    {award.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#1E293B]">
                      {award.title}
                    </h3>
                    <p className="text-sm text-[#64748B]">{award.organization}</p>
                  </div>
                </div>
                {award.highlight && (
                  <span className="px-3 py-1 bg-[#38BDF8]/20 text-[#0A192F] text-sm font-medium rounded-full border border-[#38BDF8]/30">
                    National Level
                  </span>
                )}
              </div>
              
              <p className="text-[#475569] mb-4 leading-relaxed">{award.description}</p>
              
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-[#EDE7DE]">
                <span className="text-sm font-medium text-[#0A192F]">
                  Year: {award.year}
                </span>
                {award.highlight && (
                  <span className="flex items-center text-[#38BDF8] font-semibold">
                    <Star className="w-4 h-4 mr-1 fill-[#38BDF8]" />
                    Highlight Award
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Highlights Section */}
        <div className="bg-gradient-to-r from-[#FAF6F1] to-[#BAE6FD]/30 rounded-2xl p-8 mb-12 border border-[#BAE6FD] shadow-lg">
          <h3 className="text-2xl font-bold text-[#1E293B] mb-8 text-center">
            Award Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlightsData.map((highlight, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">
                    {highlight.icon}
                  </div>
                </div>
                <h4 className="font-semibold text-[#0A192F] text-lg mb-2">
                  {highlight.title}
                </h4>
                <p className="text-[#475569] text-sm">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg border border-[#EDE7DE] p-8">
            <h3 className="text-2xl font-bold text-[#1E293B] mb-8 text-center">
              Recognition Impact
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: '15+', label: 'Years of Excellence', color: 'bg-[#BAE6FD] text-[#0A192F]' },
                { number: '25+', label: 'Total Awards', color: 'bg-[#7DD3FC] text-[#0A192F]' },
                { number: '3', label: 'National Awards', color: 'bg-[#38BDF8] text-white' },
                { number: '50K+', label: 'Lives Impacted', color: 'bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] text-white' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`${stat.color} rounded-xl p-4 mb-3 shadow-md`}>
                    <div className="text-3xl font-bold">{stat.number}</div>
                  </div>
                  <div className="text-sm font-medium text-[#475569]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Building Statement */}
        <div className="bg-gradient-to-r from-[#0A192F] to-[#172A45] rounded-2xl p-8 md:p-12 text-center shadow-2xl">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Building National-Level Trust
            </h3>
            <p className="text-[#BAE6FD] text-lg mb-6">
              Each award represents a milestone in Adv. Shardul Jadhavar's journey of excellence, 
              reinforcing credibility and trust at both district and national levels. These recognitions 
              validate the commitment to legal excellence, youth empowerment, and social development.
            </p>
            <div className="inline-flex items-center justify-center px-8 py-3 bg-white text-[#0A192F] font-semibold rounded-lg hover:bg-[#FAF6F1] transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
              <Award className="w-5 h-5 mr-2" />
              Credibility Through Recognition
            </div>
          </div>
        </div>

        {/* Additional Recognition Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg border border-[#EDE7DE] p-8">
          <h3 className="text-2xl font-bold text-[#1E293B] mb-6 text-center">
            Additional Honors & Memberships
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Rotary Club of Solapur", role: "Distinguished Member" },
              { title: "Indian Bar Association", role: "Executive Committee Member" },
              { title: "Youth Parliament India", role: "Mentor & Advisor" }
            ].map((honor, index) => (
              <div key={index} className="bg-[#FAF6F1] rounded-xl p-4 text-center hover:bg-[#BAE6FD]/30 transition-colors border border-[#EDE7DE]">
                <div className="text-lg font-semibold text-[#0A192F] mb-2">{honor.title}</div>
                <div className="text-sm text-[#475569]">{honor.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Awards;
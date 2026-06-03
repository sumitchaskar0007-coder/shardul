import React from "react";

const DomainSlider = () => {
  const domains = [
    {
      id: 1,
      name: "Late Uddhavrao Tulshiram Jadhavar Foundation's Institute of Nursing Pune",
      category: "Medical Education",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      name: "Late Uddhavrao Tulshiram Jadhavar Foundation's College of Paramedical Pune",
      category: "Paramedical",
      color: "from-emerald-500 to-green-500"
    },
    {
      id: 3,
      name: "Jadhavar College of Law Pune",
      category: "Legal Education",
      color: "from-purple-500 to-indigo-500"
    },
    {
      id: 4,
      name: "Adv Shardulrao Sudhakarrao Jadhavar College of Law Pune",
      category: "Legal Education",
      color: "from-red-500 to-pink-500"
    },
    {
      id: 5,
      name: "Jadhavar Yuva Sansad",
      category: "Youth Parliament",
      color: "from-amber-500 to-orange-500"
    },
    {
      id: 6,
      name: "Dr. Sudhakarrao Jadhavar Arts, Commerce and Science College Pune",
      category: "Arts & Science",
      color: "from-blue-600 to-blue-800"
    },
    {
      id: 7,
      name: "Jadhavar English Medium School and Junior College Pune",
      category: "School Education",
      color: "from-teal-500 to-emerald-500"
    },
    {
      id: 8,
      name: "Aditya Institute of Management Pune - Aditya Institutes Of Management - AIMS",
      category: "Management",
      color: "from-violet-500 to-purple-500"
    },
    {
      id: 9,
      name: "Aditya Management Institute - PGDM",
      category: "Management",
      color: "from-rose-500 to-pink-500"
    },
    {
      id: 10,
      name: "Jadhavar International School and Junior College Pune",
      category: "International Education",
      color: "from-amber-600 to-yellow-500"
    },
    {
      id: 11,
      name: "U.T Jadhavar Art, Commerce College",
      category: "Arts & Commerce",
      color: "from-indigo-500 to-blue-500"
    },
    {
      id: 12,
      name: "Dr. Sudhakarrao Jadhavar Primary and Secondary School Pune",
      category: "School Education",
      color: "from-green-500 to-emerald-600"
    },
    {
      id: 13,
      name: "Paradise English Medium School and Junior College Pune",
      category: "School Education",
      color: "from-pink-500 to-rose-500"
    },
    {
      id: 14,
      name: "Jadhavar Institute's Junior Colleges Pune",
      category: "Junior College",
      color: "from-cyan-500 to-blue-400"
    },
    {
      id: 15,
      name: "Dr. Sudhakarrao Jadhavar Institute of Management and Technology Pune",
      category: "Management & Tech",
      color: "from-blue-700 to-blue-900"
    },
    {
      id: 16,
      name: "Jai Ganesh College of Education - B.Ed",
      category: "Education",
      color: "from-orange-500 to-red-500"
    }
  ];

  // Leadership team
  const leadership = [
    {
      id: 1,
      name: "Adv. Shardul Jadhavar",
      position: "Chairman & Visionary Leader",
      description: "Leading the Jadhavar Group's educational revolution",
      color: "from-blue-800 to-blue-950"
    },
    {
      id: 2,
      name: "Pri. Adv. Sudhakarrao Jadhavar",
      position: "Founder & Principal",
      description: "Pioneer in establishing educational excellence",
      color: "from-purple-800 to-purple-950"
    },
    {
      id: 3,
      name: "Jadhavar Group of Institutes",
      position: "Educational Network",
      description: "Comprehensive education ecosystem",
      color: "from-amber-700 to-amber-900"
    },
    {
      id: 4,
      name: "Shardul Jadhavar Group",
      position: "Corporate Entity",
      description: "Driving innovation in education",
      color: "from-emerald-700 to-emerald-900"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-2 rounded-full mb-6">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
            <span className="font-semibold">Educational Network</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            The <span className="text-blue-600">Jadhavar</span> Educational Ecosystem
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive network of institutions dedicated to excellence across diverse educational domains
          </p>
        </div>

        {/* Leadership Cards */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Visionary Leadership</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader) => (
              <div 
                key={leader.id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
                <div className="relative z-10">
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-3">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                      </svg>
                    </div>
                    <h4 className="text-xl font-bold mb-1">{leader.name}</h4>
                    <p className="text-blue-200 text-sm font-medium">{leader.position}</p>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{leader.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Auto-scrolling Cards Container */}
        <div className="relative">
          <div className="flex overflow-hidden">
            {/* First Row - Scroll Left */}
            <div className="flex animate-scroll-left">
              {domains.map((domain) => (
                <div key={domain.id} className="flex-shrink-0 w-80 mx-3">
                  <div className={`bg-gradient-to-br ${domain.color} rounded-xl p-6 h-48 flex flex-col justify-between shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1`}>
                    <div>
                      <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full mb-4">
                        <span className="text-white text-xs font-semibold">{domain.category}</span>
                      </div>
                      <h3 className="text-white font-bold text-lg leading-tight line-clamp-3">
                        {domain.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        <span className="text-white/80 text-sm">Jadhavar Group</span>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Duplicate for seamless loop */}
            <div className="flex animate-scroll-left" aria-hidden="true">
              {domains.map((domain) => (
                <div key={`duplicate-${domain.id}`} className="flex-shrink-0 w-80 mx-3">
                  <div className={`bg-gradient-to-br ${domain.color} rounded-xl p-6 h-48 flex flex-col justify-between shadow-lg opacity-90`}>
                    <div>
                      <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full mb-4">
                        <span className="text-white text-xs font-semibold">{domain.category}</span>
                      </div>
                      <h3 className="text-white font-bold text-lg leading-tight line-clamp-3">
                        {domain.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <span className="text-white/80 text-sm">Jadhavar Group</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Second Row - Scroll Right */}
          <div className="flex overflow-hidden mt-6">
            <div className="flex animate-scroll-right">
              {[...domains].reverse().map((domain) => (
                <div key={`reverse-${domain.id}`} className="flex-shrink-0 w-72 mx-3">
                  <div className="bg-white rounded-xl p-5 h-40 flex flex-col justify-between shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:-translate-y-1">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-gray-100 px-2 py-1 rounded-lg mb-3">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${domain.color}`}></div>
                        <span className="text-gray-600 text-xs font-medium">{domain.category}</span>
                      </div>
                      <h3 className="text-gray-800 font-semibold text-sm leading-tight line-clamp-3">
                        {domain.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-600 text-xs font-medium">Learn More →</span>
                      <div className="text-gray-400 group-hover:text-blue-500 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Duplicate for seamless loop */}
            <div className="flex animate-scroll-right" aria-hidden="true">
              {[...domains].reverse().map((domain) => (
                <div key={`reverse-duplicate-${domain.id}`} className="flex-shrink-0 w-72 mx-3">
                  <div className="bg-white rounded-xl p-5 h-40 flex flex-col justify-between shadow-md border border-gray-100 opacity-90">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-gray-100 px-2 py-1 rounded-lg mb-3">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${domain.color}`}></div>
                        <span className="text-gray-600 text-xs font-medium">{domain.category}</span>
                      </div>
                      <h3 className="text-gray-800 font-semibold text-sm leading-tight line-clamp-3">
                        {domain.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-600 text-xs font-medium">Learn More →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 pt-12 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">16+</div>
              <div className="text-gray-600">Institutions</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">25K+</div>
              <div className="text-gray-600">Students Enrolled</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">1000+</div>
              <div className="text-gray-600">Faculty Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">15+</div>
              <div className="text-gray-600">Educational Domains</div>
            </div>
          </div>
        </div>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-left {
          animation: scroll-left 60s linear infinite;
        }

        .animate-scroll-right {
          animation: scroll-right 60s linear infinite;
        }

        /* Pause animation on hover */
        .flex.animate-scroll-left:hover,
        .flex.animate-scroll-right:hover {
          animation-play-state: paused;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default DomainSlider;
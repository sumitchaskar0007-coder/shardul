import React from 'react';
import { Heart, Users, BookOpen, Home, Stethoscope, Award, Target, Globe, Calendar, MapPin, ChevronRight, Star, Trophy, Shield, Zap, TrendingUp, Lightbulb, Coffee, GraduationCap, Mail, Phone, ChevronDown } from 'lucide-react';

const Initiatives = () => {
  const initiatives = [
    {
      title: 'Educational Scholarships',
      description: 'Providing merit-based and need-based scholarships to underprivileged students across Maharashtra',
      icon: <BookOpen className="w-8 h-8" />,
      color: 'bg-sky-50',
      iconColor: 'text-sky-600',
      impact: '500+ Students',
      duration: 'Since 2005',
      keyAchievements: [
        '100% graduation rate among scholarship recipients',
        '25 students qualified for national-level competitions',
        'Scholarship amount increased by 300% over 15 years'
      ],
      locations: ['Pune', 'Solapur', 'Satara', 'Kolhapur', 'Sangli']
    },
    {
      title: 'Rural Health Camps',
      description: 'Organizing free medical camps and health awareness programs in remote villages',
      icon: <Stethoscope className="w-8 h-8" />,
      color: 'bg-sky-50',
      iconColor: 'text-sky-600',
      impact: '15,000+ Patients',
      duration: 'Since 2008',
      keyAchievements: [
        '50+ health camps conducted annually',
        'Partnership with 25+ doctors and medical professionals',
        'Early detection programs for diabetes and hypertension'
      ],
      locations: ['Rural Pune', 'Solapur District', 'Satara Villages']
    },
    {
      title: 'Women Empowerment',
      description: 'Skill development and entrepreneurship programs for rural women',
      icon: <Users className="w-8 h-8" />,
      color: 'bg-sky-50',
      iconColor: 'text-sky-600',
      impact: '2,000+ Women',
      duration: 'Since 2010',
      keyAchievements: [
        'Self-help group formation and training',
        'Micro-enterprise development support',
        'Digital literacy programs for women'
      ],
      locations: ['Pune District', 'Solapur', 'Satara']
    },
    {
      title: 'Community Development',
      description: 'Infrastructure development and community welfare programs',
      icon: <Home className="w-8 h-8" />,
      color: 'bg-sky-50',
      iconColor: 'text-sky-600',
      impact: '50+ Villages',
      duration: 'Since 2012',
      keyAchievements: [
        'Clean drinking water projects',
        'Community hall constructions',
        'Sanitation and hygiene awareness'
      ],
      locations: ['Multiple districts across Maharashtra']
    },
    {
      title: 'Legal Aid Clinic',
      description: 'Free legal assistance and awareness programs for marginalized communities',
      icon: <Shield className="w-8 h-8" />,
      color: 'bg-sky-50',
      iconColor: 'text-sky-600',
      impact: '3,000+ Beneficiaries',
      duration: 'Since 2015',
      keyAchievements: [
        'Free legal consultation camps',
        'Awareness about fundamental rights',
        'Assistance in documentation and legal procedures'
      ],
      locations: ['Pune', 'Solapur', 'Court premises']
    },
    {
      title: 'Youth Development',
      description: 'Sports, cultural, and leadership programs for youth development',
      icon: <Trophy className="w-8 h-8" />,
      color: 'bg-sky-50',
      iconColor: 'text-sky-600',
      impact: '5,000+ Youth',
      duration: 'Since 2017',
      keyAchievements: [
        'Annual sports competitions',
        'Cultural exchange programs',
        'Leadership training workshops'
      ],
      locations: ['Urban and Rural areas of Maharashtra']
    }
  ];

  const impactStats = [
    { number: '25,000+', label: 'Total Beneficiaries', icon: <Users className="w-6 h-6" /> },
    { number: '15+', label: 'Years of Service', icon: <Calendar className="w-6 h-6" /> },
    { number: '50+', label: 'Villages Covered', icon: <MapPin className="w-6 h-6" /> },
    { number: '100+', label: 'Programs Conducted', icon: <Target className="w-6 h-6" /> }
  ];

  const coreValues = [
    {
      title: 'Compassion',
      description: 'Empathy-driven approach to social service',
      icon: <Heart className="w-6 h-6" />
    },
    {
      title: 'Sustainability',
      description: 'Creating long-term impact through sustainable programs',
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: 'Inclusivity',
      description: 'Ensuring no community is left behind',
      icon: <Globe className="w-6 h-6" />
    },
    {
      title: 'Innovation',
      description: 'Adapting modern approaches to social challenges',
      icon: <Lightbulb className="w-6 h-6" />
    }
  ];

  const recentAchievements = [
    { year: '2023', achievement: 'Expanded scholarship program to 100 new students' },
    { year: '2022', achievement: 'Established 5 new women self-help groups' },
    { year: '2021', achievement: 'Conducted largest health camp serving 2000+ patients' },
    { year: '2020', achievement: 'Digital education initiative during pandemic' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-milk-white via-milk-white/95 to-milk-white font-poppins">
      
      {/* Hero Section - Dark Navy Blue Background */}
      <div className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-72 h-72 bg-sky-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-10 right-10 w-72 h-72 bg-sky-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-sky-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
                <Heart className="w-5 h-5 text-sky-300" />
                <span className="text-sm font-medium text-sky-100">Social Initiatives</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Transforming Lives,
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-sky-400">
                  Building Communities
                </span>
              </h1>
              <p className="text-xl text-sky-100 mb-8 max-w-2xl">
                Adv. Shardul Sudhakarrao Jadhavar's commitment to social welfare through 
                comprehensive initiatives in education, healthcare, women empowerment, 
                and community development.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-3 bg-gradient-to-r from-sky-500 to-sky-600 text-white font-semibold rounded-lg hover:from-sky-600 hover:to-sky-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-sky-500/25 flex items-center justify-center">
                  <span>Explore Initiatives</span>
                  <ChevronDown className="w-4 h-4 ml-2 animate-bounce" />
                </button>
                <button className="px-8 py-3 bg-transparent border-2 border-white/50 text-white font-semibold rounded-lg hover:bg-white/10 hover:border-white transition-all duration-300">
                  Get Involved
                </button>
              </div>
            </div>
            
            {/* Hero Stats */}
            <div className="grid grid-cols-2 gap-6">
              {impactStats.map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-sky-500/50 transition-all duration-300 hover:transform hover:scale-105">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 bg-gradient-to-r from-sky-500/20 to-sky-600/20 rounded-lg">
                      <div className="text-sky-300">
                        {stat.icon}
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-white">{stat.number}</div>
                  </div>
                  <div className="text-sky-200 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-16 text-milk-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="currentColor" opacity="1"></path>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        
        {/* Introduction Card */}
        <div className="bg-milk-white rounded-2xl shadow-xl border border-sky-100 p-8 md:p-12 mb-16">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-sky-100 to-navy-50 rounded-2xl mb-6 shadow-lg">
              <Award className="w-10 h-10 text-navy-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              Adv. Shardul Sudhakarrao Jadhavar
              <span className="block text-lg text-navy-600 mt-2">Social & Educational Trust</span>
            </h2>
            <p className="text-lg text-navy-700 mb-8 leading-relaxed">
              Established with a vision to create sustainable social impact, our initiatives focus on 
              empowering communities through education, healthcare, and skill development. With over 
              15 years of dedicated service, we have touched the lives of thousands across Maharashtra.
            </p>
            <div className="inline-flex items-center space-x-2 text-navy-600 font-semibold text-lg bg-sky-50 px-6 py-3 rounded-full">
              <Heart className="w-5 h-5 text-sky-600" />
              <span>Serving Humanity Since 2005</span>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-navy-900 mb-8 text-center">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-milk-white rounded-xl shadow-lg border border-sky-100 p-6 hover:shadow-xl transition-all duration-300 hover:border-sky-200 group">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-gradient-to-r from-sky-50 to-navy-50 rounded-lg group-hover:from-sky-100 group-hover:to-navy-100 transition-all duration-300">
                    <div className="text-navy-600 group-hover:text-sky-600 transition-colors duration-300">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-navy-900">{value.title}</h3>
                </div>
                <p className="text-navy-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Initiatives Grid */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-4">
              Our Social Initiatives
            </h2>
            <p className="text-navy-600 max-w-2xl mx-auto">
              Comprehensive programs designed to address key social challenges and create lasting impact
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              <div 
                key={index} 
                className="group bg-milk-white rounded-xl shadow-lg border border-sky-100 overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-navy-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-4 rounded-xl ${initiative.color} border border-sky-200`}>
                      <div className={initiative.iconColor}>
                        {initiative.icon}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-sm font-medium">
                        {initiative.duration}
                      </div>
                      <div className="text-lg font-bold text-navy-600 mt-2">{initiative.impact}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-navy-700 transition-colors">{initiative.title}</h3>
                  <p className="text-navy-600 mb-6">
                    {initiative.description}
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-navy-700 mb-2">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {initiative.keyAchievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start text-sm text-navy-600">
                            <ChevronRight className="w-4 h-4 text-sky-500 mr-2 flex-shrink-0 mt-0.5" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <div className="flex items-center text-sm text-navy-500 mb-2">
                        <MapPin className="w-4 h-4 mr-2 text-sky-500" />
                        <span className="font-medium">Locations:</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {initiative.locations.map((location, idx) => (
                          <span key={idx} className="px-2 py-1 bg-sky-50 text-sky-700 rounded text-xs border border-sky-100">
                            {location}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="px-6 py-4 bg-sky-50 border-t border-sky-100 group-hover:bg-sky-100 transition-colors duration-300">
                  <div className="text-center">
                    <button className="text-navy-600 font-semibold hover:text-sky-600 transition-colors flex items-center justify-center space-x-2">
                      <span>Learn More</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-navy-800 via-navy-700 to-navy-900 rounded-2xl shadow-2xl overflow-hidden border border-navy-700">
            <div className="px-8 py-12 relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
              </div>
              
              <div className="text-center mb-10 relative z-10">
                <h2 className="text-3xl font-bold text-white mb-4">Cumulative Impact</h2>
                <p className="text-sky-100 max-w-2xl mx-auto">
                  Over 15 years of dedicated service creating meaningful change across communities
                </p>
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                <div className="text-center">
                  <div className="text-5xl font-bold text-white mb-2">25K+</div>
                  <div className="text-sky-100 font-medium">Lives Touched</div>
                  <div className="text-sky-200 text-sm mt-1">Direct Beneficiaries</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-white mb-2">500+</div>
                  <div className="text-sky-100 font-medium">Scholarships</div>
                  <div className="text-sky-200 text-sm mt-1">Merit & Need-based</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-white mb-2">50+</div>
                  <div className="text-sky-100 font-medium">Health Camps</div>
                  <div className="text-sky-200 text-sm mt-1">Annual Average</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-white mb-2">2000+</div>
                  <div className="text-sky-100 font-medium">Women Empowered</div>
                  <div className="text-sky-200 text-sm mt-1">Skill Development</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Achievements & Timeline */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Recent Achievements */}
            <div className="bg-milk-white rounded-2xl shadow-lg border border-sky-100 p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-gradient-to-r from-sky-50 to-navy-50 rounded-lg">
                  <Trophy className="w-6 h-6 text-navy-600" />
                </div>
                <h2 className="text-2xl font-bold text-navy-900">Recent Achievements</h2>
              </div>
              <div className="space-y-6">
                {recentAchievements.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 hover:bg-sky-50 rounded-lg transition-colors duration-300 border border-transparent hover:border-sky-200">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-sky-100 to-navy-100 rounded-lg flex items-center justify-center border border-sky-200">
                        <div className="text-navy-600 font-bold">{item.year}</div>
                      </div>
                    </div>
                    <div>
                      <p className="text-navy-700">{item.achievement}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Geographic Reach */}
            <div className="bg-milk-white rounded-2xl shadow-lg border border-sky-100 p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-gradient-to-r from-sky-50 to-navy-50 rounded-lg">
                  <MapPin className="w-6 h-6 text-navy-600" />
                </div>
                <h2 className="text-2xl font-bold text-navy-900">Geographic Reach</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-sky-50 rounded-lg border border-sky-100">
                  <MapPin className="w-6 h-6 text-sky-600" />
                  <div>
                    <h3 className="font-semibold text-navy-900">Primary Focus Areas</h3>
                    <p className="text-navy-600 text-sm">Western Maharashtra Region</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { city: 'Pune', programs: '15+', color: 'from-sky-100 to-sky-200', text: 'text-sky-800' },
                    { city: 'Solapur', programs: '10+', color: 'from-blue-100 to-blue-200', text: 'text-blue-800' },
                    { city: 'Satara', programs: '8+', color: 'from-navy-100 to-navy-200', text: 'text-navy-800' },
                    { city: 'Kolhapur', programs: '6+', color: 'from-cyan-100 to-cyan-200', text: 'text-cyan-800' }
                  ].map((region, index) => (
                    <div key={index} className={`bg-gradient-to-r ${region.color} rounded-lg p-4 border border-sky-100`}>
                      <div className="font-bold text-navy-900 text-lg mb-1">{region.city}</div>
                      <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${region.text} bg-white/50`}>
                        {region.programs} Programs
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials/Impact Stories */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-sky-50 via-milk-white to-navy-50 rounded-2xl border border-sky-200 p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-navy-900 mb-4">Impact Stories</h2>
              <p className="text-navy-600 max-w-2xl mx-auto">
                Real stories of transformation from beneficiaries across our programs
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-milk-white rounded-xl p-6 shadow-sm border border-sky-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-sky-100 to-sky-200 rounded-full flex items-center justify-center border border-sky-200">
                    <GraduationCap className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-navy-900">Rajesh Kumar</div>
                    <div className="text-sm text-navy-500">Engineering Student</div>
                  </div>
                </div>
                <p className="text-navy-600 italic">
                  "The scholarship helped me complete my engineering degree. Today, I'm working at a 
                  multinational company and supporting my family."
                </p>
              </div>
              
              <div className="bg-milk-white rounded-xl p-6 shadow-sm border border-sky-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-sky-100 to-sky-200 rounded-full flex items-center justify-center border border-sky-200">
                    <Users className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-navy-900">Sunita Patil</div>
                    <div className="text-sm text-navy-500">SHG Leader</div>
                  </div>
                </div>
                <p className="text-navy-600 italic">
                  "The women empowerment program gave me the confidence and skills to start my own 
                  tailoring business. Now I employ 5 other women from my village."
                </p>
              </div>
              
              <div className="bg-milk-white rounded-xl p-6 shadow-sm border border-sky-100 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-sky-100 to-sky-200 rounded-full flex items-center justify-center border border-sky-200">
                    <Home className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-navy-900">Village Elder</div>
                    <div className="text-sm text-navy-500">Community Leader</div>
                  </div>
                </div>
                <p className="text-navy-600 italic">
                  "The clean drinking water project transformed our village. Children are healthier, 
                  and women don't have to walk miles for water anymore."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Future Initiatives */}
        <div className="mb-16">
          <div className="bg-milk-white rounded-2xl shadow-lg border border-sky-100 p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-navy-900 mb-4">Future Initiatives</h2>
              <p className="text-navy-600 max-w-2xl mx-auto">
                Expanding our reach and impact through new programs and partnerships
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-r from-sky-50 to-sky-100 rounded-xl p-6 border border-sky-200 hover:border-sky-300 transition-colors duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <Target className="w-6 h-6 text-sky-600" />
                  <h3 className="font-semibold text-navy-900">Digital Literacy</h3>
                </div>
                <p className="text-navy-600 text-sm">
                  Expanding computer education and digital skills training to 50 more villages by 2025
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 hover:border-blue-300 transition-colors duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <Heart className="w-6 h-6 text-blue-600" />
                  <h3 className="font-semibold text-navy-900">Mental Health</h3>
                </div>
                <p className="text-navy-600 text-sm">
                  Introducing mental health awareness and counseling services in rural communities
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-cyan-50 to-cyan-100 rounded-xl p-6 border border-cyan-200 hover:border-cyan-300 transition-colors duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <Zap className="w-6 h-6 text-cyan-600" />
                  <h3 className="font-semibold text-navy-900">Green Initiatives</h3>
                </div>
                <p className="text-navy-600 text-sm">
                  Environmental conservation and sustainable livelihood programs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-navy-950 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl border border-navy-700 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-sky-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-sky-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Join Our Mission</h3>
              <p className="text-sky-100 mb-8 max-w-2xl mx-auto text-lg">
                Together, we can create lasting change. Join us as a volunteer, partner, or donor 
                in our mission to transform lives and build stronger communities.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="px-8 py-3 bg-gradient-to-r from-sky-500 to-sky-600 text-white font-bold rounded-lg hover:from-sky-600 hover:to-sky-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-sky-500/25">
                  Become a Volunteer
                </button>
                <button className="px-8 py-3 bg-transparent border-2 border-sky-400 text-white font-bold rounded-lg hover:bg-sky-400/20 transition-all duration-300">
                  Make a Donation
                </button>
                <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/20 transition-all duration-300">
                  Partner With Us
                </button>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sky-200 text-sm">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>initiatives@jadhavartrust.in</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>Helpline: +91 1800-XXX-XXX</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8 border-t border-sky-100">
          <div className="flex flex-col md:flex-row items-center justify-between mb-6">
            <div className="mb-4 md:mb-0">
              <div className="text-2xl font-bold text-navy-900">Adv. Shardul Sudhakarrao Jadhavar</div>
              <div className="text-navy-600">Social & Educational Trust</div>
            </div>
            <div className="flex space-x-4">
              {['Registered', '80G Certified', 'FCRA Compliant'].map((item, idx) => (
                <span key={idx} className="px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-sm border border-sky-100">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <p className="text-navy-500">
            Creating opportunities, empowering communities, transforming lives.
          </p>
          <div className="mt-2 text-sm text-navy-400">
            © 2005-2024 Jadhavar Social Initiatives • All Rights Reserved
          </div>
        </div>
      </div>

      {/* Add custom styles for animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default Initiatives;
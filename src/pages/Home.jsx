import React, { useState } from 'react';
import { Award, Users, Building, Target, Briefcase, BookOpen, Shield, Users as People, Home, Mail, Phone, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import './ShardulProfile.css';

const ShardulProfile = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Authority Stats
  const stats = [
    { number: "25+", label: "Years in Education", icon: <Award /> },
    { number: "15+", label: "Institutions Managed", icon: <Building /> },
    { number: "12,000+", label: "Students Impacted", icon: <Users /> },
    { number: "8+", label: "National Committees", icon: <Target /> }
  ];

  // Leadership Responsibilities
  const responsibilities = [
    {
      title: "Academic Oversight",
      description: "Ensuring curriculum excellence and maintaining educational standards across all institutions."
    },
    {
      title: "Faculty Development",
      description: "Mentoring and training educators to deliver world-class teaching methodologies."
    },
    {
      title: "Student Welfare",
      description: "Overseeing student support services and holistic development programs."
    },
    {
      title: "Infrastructure Planning",
      description: "Strategic planning and development of state-of-the-art educational facilities."
    },
    {
      title: "Parent Relations",
      description: "Building strong partnerships with parents for collaborative education."
    },
    {
      title: "Policy Implementation",
      description: "Developing and implementing progressive educational policies."
    }
  ];

  // Institutions with images
  const institutions = [
    {
      name: "Adv. Shardulrao Sudhakarrao Jadhavar College of Law",
      description: "Pioneering legal education with Free Legal Aid Centre and Moot Court Excellence programs.",
      image: "/assets/images/hero1.png", // Add your image path
      alt: "Adv. Shardulrao Sudhakarrao Jadhavar College of Law Campus"
    },
    {
      name: "Jadhavar Group of Institutes | Knowledge Hub",
      description: "Leading educational group contributing to quality education and institutional excellence in Pune.",
      image: "/assets/images/jadhavar.png", // Add your image path
      alt: "Jadhavar Group of Institutes Campus"
    },
    {
      name: "Jadhavar Yuva Sansad (Youth Parliament)",
      description: "One of the largest student parliaments in Maharashtra, fostering democratic values.",
      image: "/assets/images/yuva.png", // Add your image path
      alt: "Jadhavar Yuva Sansad Youth Parliament Session"
    },
    {
      name: "Dr. Sudhakarrao Jadhavar Social & Educational Trust",
      description: "Driving social change through educational initiatives and community development programs.",
      image: "/assets/images/social.png", // Add your image path
      alt: "Dr. Sudhakarrao Jadhavar Social & Educational Trust"
    }
  ];

  // Achievements Preview
  const achievements = [
    {
      title: "National Awards",
      description: "Recognized by national bodies for excellence in education and youth leadership."
    },
    {
      title: "Educational Excellence",
      description: "Multiple institutions under leadership consistently achieve outstanding academic results."
    },
    {
      title: "Social Initiatives",
      description: "Pioneered numerous community development and educational outreach programs."
    },
    {
      title: "Media Recognition",
      description: "Featured in national media for innovative approaches to education and youth development."
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % institutions.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + institutions.length) % institutions.length);
  };

  return (
    <div className="shardul-profile">
      {/* SEO Meta (hidden) */}
      <header className="profile-header">
        <h1>Adv. Shardul Sudhakarrao Jadhavar | Secretary – Jadhavar Group of Institutes</h1>
        <meta name="description" content="Adv. Shardul Sudhakarrao Jadhavar serves as the Secretary of Jadhavar Group of Institutes, contributing to quality education, academic leadership, and institutional excellence in Pune." />
      </header>

      {/* 1️⃣ Hero Section */}
      <section className="profile-hero" aria-label="Executive Profile">
  <div className="container">
    <div className="grid-layout">
      
      {/* Content Column */}
      <div className="content-column">
        <div className="content-wrapper">
          
          {/* Badge - Professional Role */}
          <div className="role-badge" aria-label="Current Position">
            <span className="badge-text">Vice-President – School & Academic Affairs</span>
          </div>
          
          {/* Main Headline */}
          <header className="headline-group">
            <h1 className="name-title">
              <span className="name-prefix">Adv.</span>
              <span className="name-main">Shardul Sudhakarrao Jadhavar</span>
            </h1>
            <p className="professional-tagline">
              Advocate, Entrepreneur & Visionary Leader shaping the future of education 
              through innovation and excellence.
            </p>
          </header>
          
          {/* Call to Action */}
          <div className="action-group">
            <a 
              href="#leadership" 
              className="btn btn-primary"
              aria-label="View Leadership Portfolio"
            >
              <span>View Leadership Portfolio</span>
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a 
              href="#achievements" 
              className="btn btn-secondary"
              aria-label="Explore Professional Achievements"
            >
              <span>Explore Achievements</span>
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
          
        </div>
      </div>
      
      {/* Image Column */}
      <div className="image-column">
        <div className="portrait-wrapper">
          <div className="portrait-frame">
            <img
              src="/assets/images/about2.png"
              alt="Portrait of Adv. Shardul Sudhakarrao Jadhavar"
              className="portrait-img"
              loading="eager"
              width="320"
              height="400"
            />
          </div>
          
          {/* Professional Badges */}
          <div className="professional-badges">
            <span className="badge-tag">Advocate</span>
            <span className="badge-tag">Entrepreneur</span>
            <span className="badge-tag">Youth Icon</span>
          </div>
          
        </div>
      </div>
      
    </div>
  </div>
</section>

      {/* 2️⃣ Authority Stats */}
      <section className="authority-stats">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3️⃣ About Section */}
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Section Title */}
    <h2 className="section-title text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] mb-6 sm:mb-8 text-center">
      About the Vice-President
    </h2>

    {/* Content */}
    <div className="space-y-5 sm:space-y-6 text-base sm:text-lg leading-relaxed text-[#475569] text-justify">

      <p>
        Adv. Shardul Sudhakarrao Jadhavar represents the vibrant and progressive
        leadership of the Jadhavar Group&apos;s educational legacy. Groomed from a
        young age to shoulder responsibility, he began his training in educational
        administration while still in the 11th standard. Today, he stands as a
        multifaceted leader who has not only maintained the group&apos;s high
        standards but expanded its horizons into new territories.
      </p>

      <p>
        His leadership philosophy centers on creating educational ecosystems that
        foster critical thinking, innovation, and civic responsibility. Under his
        guidance, institutions have evolved into centers of excellence that prepare
        students not just for careers, but for meaningful contributions to society.
      </p>

    </div>
  </div>
</section>

      {/* 4️⃣ Leadership Responsibilities */}
      <section id="leadership" className="leadership-section">
        <h2 className="section-title">Leadership & Responsibilities</h2>
        <div className="leadership-grid">
          {responsibilities.map((responsibility, index) => (
            <div key={index} className="leadership-card">
              <h4>{responsibility.title}</h4>
              <p>{responsibility.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5️⃣ Institutions Section - Updated with images on right side */}
      <section className="institutions-section">
        <h2 className="section-title">Institutions Under Leadership</h2>
        <div className="slider-container">
          <div className="institution-slider">
            {institutions.map((institution, index) => (
              <div 
                key={index} 
                className={`institution-slide ${index === currentSlide ? 'active' : ''}`}
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                <div className="slide-content">
                  <div className="slide-info">
                    <div className="institution-number">0{index + 1}</div>
                    <h3 className="slide-title">{institution.name}</h3>
                    <p className="slide-description">{institution.description}</p>
                    <div className="slide-features">
                      <span className="feature-tag">Academic Excellence</span>
                      <span className="feature-tag">Infrastructure</span>
                      <span className="feature-tag">Student Support</span>
                    </div>
                    <button className="learn-more-btn">
                      Learn More →
                    </button>
                  </div>
                  <div className="slide-image">
                    <img 
                      src={institution.image} 
                      alt={institution.alt}
                      className="institution-image"
                    />
                    <div className="image-overlay">
                      <div className="overlay-content">
                        <h4>Key Highlights</h4>
                        <ul>
                          <li>State-of-the-art facilities</li>
                          <li>Experienced faculty</li>
                          <li>Industry partnerships</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="slider-controls">
            <button className="slider-btn prev-btn" onClick={prevSlide}>
              <ChevronLeft size={24} />
            </button>
            <div className="slider-info">
              <span className="current-slide">{currentSlide + 1}</span>
              <span className="slide-divider">/</span>
              <span className="total-slides">{institutions.length}</span>
            </div>
            <button className="slider-btn next-btn" onClick={nextSlide}>
              <ChevronRight size={24} />
            </button>
          </div>
          <div className="slider-dots">
            {institutions.map((_, index) => (
              <button
                key={index}
                className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6️⃣ Achievements Preview */}
      <section id="achievements" className="achievements-section">
        <h2 className="section-title">Achievements & Recognition</h2>
        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <div key={index} className="achievement-card">
              <h4>{achievement.title}</h4>
              <p>{achievement.description}</p>
            </div>
          ))}
        </div>
        <div className="achievements-cta">
          <a href="/achievements" className="cta-button cta-primary">
            View All Achievements →
          </a>
        </div>
      </section>

      {/* 7️⃣ Philosophy Section */}
      <section className="philosophy-section">
        <div className="quote-block">
          <div className="quote-mark">"</div>
          <p className="quote-text">
            Education is not preparation for life; education is life itself.
          </p>
          <p className="quote-author">
            — Adv. Shardul Sudhakarrao Jadhavar, Vice-President
          </p>
        </div>
      </section>

      {/* 8️⃣ Message Section */}
      <section className="message-section">
        <div className="message-container">
          <div className="message-content">
            <h3>A Message to Parents & Students</h3>
            <p>
              At the Jadhavar Group of Institutes, we believe in nurturing not just academic 
              excellence, but also character, creativity, and compassion. Our commitment is to 
              provide an educational environment where every student can discover their potential 
              and develop the skills needed for success in an ever-changing world.
            </p>
            <p>
              We partner with parents to create a supportive ecosystem that fosters growth, 
              resilience, and a lifelong love for learning. Together, we shape future leaders 
              who will make meaningful contributions to society.
            </p>
          </div>
          <div className="message-image">
  <img
    src="/assets/images/parent.png"
    alt="Educational Environment"
    className="message-img"
  />
</div>

        </div>
      </section>
    </div>
  );
};

export default ShardulProfile;
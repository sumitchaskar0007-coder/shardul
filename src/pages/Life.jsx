import React from 'react';
import { Helmet } from 'react-helmet';
import { 
  Users, GraduationCap, Award, BookOpen, 
  Globe, Target, Calendar, MapPin, Star
} from 'lucide-react';

const LifeAtJadhavar = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Life at Jadhavar | Campus Experience & Student Life</title>
        <meta 
          name="description" 
          content="Discover campus life at Jadhavar Educational Institutions. Modern facilities, academic excellence, and holistic development for students."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-[#0A192F] to-[#172A45]">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Life at Jadhavar
          </h1>
          <p className="text-xl text-[#BAE6FD] mb-8">
            A transformative educational experience that shapes future leaders through academic excellence and holistic development.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0A192F] mb-4">
              Campus Experience
            </h2>
            <p className="text-lg text-[#475569]">
              Our campus is designed to provide a balanced environment where students excel academically while developing essential life skills.
            </p>
          </div>

          {/* Key Features */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-[#FAF6F1] p-6 rounded-lg border border-[#EDE7DE]">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-[#38BDF8] rounded-lg mr-4">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#0A192F]">Academic Excellence</h3>
              </div>
              <p className="text-[#475569]">
                Modern classrooms, expert faculty, and innovative teaching methods ensure top-quality education.
              </p>
            </div>

            <div className="bg-[#FAF6F1] p-6 rounded-lg border border-[#EDE7DE]">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-[#38BDF8] rounded-lg mr-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#0A192F]">Student Community</h3>
              </div>
              <p className="text-[#475569]">
                Diverse and inclusive environment fostering collaboration, leadership, and lifelong friendships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-[#FAF6F1]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#0A192F] mb-12 text-center">
            Campus Facilities
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-[#EDE7DE]">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-[#BAE6FD] rounded mr-4">
                  <BookOpen className="w-5 h-5 text-[#0A192F]" />
                </div>
                <h3 className="font-semibold text-[#0A192F]">Learning Resources</h3>
              </div>
              <ul className="space-y-2 text-[#475569]">
                <li>• Modern libraries with digital access</li>
                <li>• Advanced laboratories</li>
                <li>• Research centers</li>
                <li>• E-learning platforms</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-[#EDE7DE]">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-[#7DD3FC] rounded mr-4">
                  <Award className="w-5 h-5 text-[#0A192F]" />
                </div>
                <h3 className="font-semibold text-[#0A192F]">Development Facilities</h3>
              </div>
              <ul className="space-y-2 text-[#475569]">
                <li>• Sports complexes</li>
                <li>• Cultural centers</li>
                <li>• Auditoriums</li>
                <li>• Cafeterias & Common areas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Life */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#0A192F] mb-12 text-center">
            A Balanced Day
          </h2>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="bg-[#0A192F] text-white px-4 py-2 rounded mr-6 min-w-24 text-center">
                <div className="font-bold">8:00 AM</div>
              </div>
              <div>
                <h3 className="font-semibold text-[#0A192F] mb-2">Academic Sessions</h3>
                <p className="text-[#475569]">Interactive classroom learning and practical sessions</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-[#0A192F] text-white px-4 py-2 rounded mr-6 min-w-24 text-center">
                <div className="font-bold">2:00 PM</div>
              </div>
              <div>
                <h3 className="font-semibold text-[#0A192F] mb-2">Extracurricular Activities</h3>
                <p className="text-[#475569]">Sports, clubs, and cultural programs</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-[#0A192F] text-white px-4 py-2 rounded mr-6 min-w-24 text-center">
                <div className="font-bold">4:00 PM</div>
              </div>
              <div>
                <h3 className="font-semibold text-[#0A192F] mb-2">Skill Development</h3>
                <p className="text-[#475569]">Workshops, seminars, and project work</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-[#0A192F] text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-[#38BDF8]" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Excellence</h3>
              <p className="text-[#BAE6FD] text-sm">Commitment to quality in education and character building</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-[#38BDF8]" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Inclusivity</h3>
              <p className="text-[#BAE6FD] text-sm">Welcoming diverse backgrounds and perspectives</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#38BDF8]" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Community</h3>
              <p className="text-[#BAE6FD] text-sm">Fostering collaboration and social responsibility</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#0A192F] mb-12 text-center">
            Student Experiences
          </h2>

          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg border border-[#EDE7DE] shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[#BAE6FD] rounded-full flex items-center justify-center mr-4">
                  <div className="font-bold text-[#0A192F]">RS</div>
                </div>
                <div>
                  <div className="font-semibold text-[#0A192F]">Rajesh Sharma</div>
                  <div className="text-sm text-[#64748B]">Engineering Student</div>
                </div>
              </div>
              <p className="text-[#475569] italic">
                "The campus environment at Jadhavar perfectly balances academic rigor with personal growth opportunities."
              </p>
              <div className="flex mt-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 text-[#38BDF8] fill-current" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-[#0A192F] mb-6">
            Experience Jadhavar
          </h3>
          <p className="text-[#475569] mb-8">
            Join our community dedicated to excellence in education and holistic development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="px-8 py-3 bg-[#0A192F] text-white font-semibold rounded-lg hover:bg-[#172A45] transition-colors"
            >
              Admissions
            </a>
            <a 
              href="/contact" 
              className="px-8 py-3 bg-white border-2 border-[#0A192F] text-[#0A192F] font-semibold rounded-lg hover:bg-[#FAF6F1] transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LifeAtJadhavar;
import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A192F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        {/* ================= TOP SECTION ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-[#2D436F] pb-8">

          {/* BRAND */}
          <div className="space-y-4 text-center md:text-left">
            <div className="bg-white p-2 rounded-lg inline-flex items-center justify-center">
              <img
                src="/assets/images/logo/logo1.png"
                alt="Adv. Shardul Sudhakarrao Jadhavar Logo"
                className="h-10 sm:h-12 w-auto"
              />
            </div>

            <h2 className="text-base sm:text-lg font-semibold">
              Adv. Shardul Sudhakarrao Jadhavar
            </h2>

            <p className="text-[#BAE6FD] text-sm leading-relaxed max-w-md mx-auto md:mx-0">
              Vice President – School & Academic Affairs. Visionary leadership
              dedicated to academic excellence and institutional growth.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="text-center md:text-left">
            <h3 className="text-base font-semibold mb-4 text-[#38BDF8]">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-[#BAE6FD]">
              <li>
                <Link to="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/leadership/roles" className="hover:text-white">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/education/institution" className="hover:text-white">
                  Institutions
                </Link>
              </li>
              <li>
                <Link to="/initiatives/social" className="hover:text-white">
                  Initiatives
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="text-center md:text-left">
            <h3 className="text-base font-semibold mb-4 text-[#38BDF8]">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-[#BAE6FD]">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <Mail className="w-4 h-4 text-[#38BDF8]" />
                
lutjfoundationa@gmail.com
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3">
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                +91 9823872816 / 9822018921
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3">
                <MapPin className="w-4 h-4 text-[#38BDF8]" />
                Pune, Maharashtra
              </div>
            </div>
          </div>
        </div>

        {/* ================= SOCIAL MEDIA ================= */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 py-6 border-b border-[#2D436F] text-center md:text-left">
          <p className="text-sm text-[#BAE6FD]">
            Follow for leadership & institutional updates
          </p>

          <div className="flex gap-4 justify-center">
            <a
              href="https://www.instagram.com/adv.shardul_jadhavar_/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <Instagram />
            </a>
            <a
              href="https://www.facebook.com/shardul.jadhavar/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <Facebook />
            </a>
            <a
              href="https://x.com/JadhavarSpeaks"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <Twitter />
            </a>
            <a
              href="https://www.youtube.com/@jadhavargroupofinstitutespune"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              <Youtube />
            </a>
          </div>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-6 text-sm text-center md:text-left">
          <p className="text-[#7DD3FC]">
            Copyright © {currentYear} Trijja Media Works - All Rights Reserved.
          </p>

          <div className="flex gap-5 text-[#BAE6FD]">
            <Link to="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>

      {/* ================= ICON STYLE ================= */}
      <style jsx>{`
        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #172a45;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #38bdf8;
          transition: all 0.25s ease;
        }
        .social-icon:hover {
          background: #38bdf8;
          color: #0a192f;
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
}

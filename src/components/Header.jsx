import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Helmet } from "react-helmet";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const location = useLocation();

  const navItems = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    {
      label: "Education",
      sub: [
        { label: "Educational Institutions", to: "/education/institution" },
        { label: "Academic Achievements", to: "/education/achievements" },
      ],
    },
    {
      label: "Leadership",
      sub: [
        { label: "Leadership Roles", to: "/leadership/roles" },
        { label: "Vision & Mission", to: "/leadership/vision" },
      ],
    },
    {
      label: "UDAN",
      sub: Array.from({ length: 8 }, (_, i) => ({
        label: `UDAN-${i + 1}`,
        to: `/udan/${i + 1}`,
      })),
    },
    { label: "Life@Jadhavar", to: "/life" },
    {
      label: "Initiatives",
      sub: [
        { label: "Social Initiatives", to: "/initiatives/social" },
        { label: "Youth Programs", to: "/initiatives/youth" },
      ],
    },
    {
      label: "Recognition",
      sub: [
        { label: "Awards", to: "/awards" },
        { label: "Photo Gallery", to: "/gallery" },
        { label: "Press & Interviews", to: "/videos" },
            { label: "Blogs", to: "/blog" },

      ],
    },
    { label: "Contact", to: "/contact" },
  ];

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setDropdown(null);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "unset";
    return () => (document.body.style.overflow = "unset");
  }, [menuOpen]);

  const navLinkBase =
    "px-3 py-2 md:px-4 md:py-2.5 text-sm font-medium";

  return (
    <>
      {/* ================= SEO ================= */}
      <Helmet>
        <title>Adv. Shardul Sudhakarrao Jadhavar | Education & Leadership</title>
        <meta
          name="description"
          content="Official website of Adv. Shardul Sudhakarrao Jadhavar – Advocate, Education Leader & Social Reformer."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Helmet>

      {/* ================= HEADER ================= */}
      <header className="fixed top-0 left-0 w-full z-[9999] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* LOGO */}
            <Link to="/" className="flex items-center flex-shrink-0">
              <img
                src="/assets/images/logo/logo1.png"
                alt="Adv. Shardul Sudhakarrao Jadhavar Logo"
                className="h-10 md:h-12 w-auto"
              />
            </Link>

            {/* ================= DESKTOP NAV ================= */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navItems.map((item) =>
                item.sub ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setDropdown(item.label)}
                    onMouseLeave={() => setDropdown(null)}
                  >
                    <button
                      className={`${navLinkBase} flex items-center gap-1 text-gray-700`}
                    >
                      {item.label}
                      <ChevronDown className="h-4 w-4" />
                    </button>

                    {dropdown === item.label && (
                      <div className="absolute left-0 top-full mt-1 min-w-[220px] bg-white">
                        {item.sub.map((sub) => (
                          <NavLink
                            key={sub.to}
                            to={sub.to}
                            className={({ isActive }) =>
                              `block px-4 py-3 text-sm ${
                                isActive
                                  ? "text-[#0A192F] font-medium"
                                  : "text-gray-700"
                              }`
                            }
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `${navLinkBase} ${
                        isActive
                          ? "text-[#0A192F] font-semibold"
                          : "text-gray-700"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>

            {/* ================= MOBILE BUTTON ================= */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* ================= MOBILE MENU ================= */}
        <div
          className={`lg:hidden fixed inset-0 top-16 md:top-20 bg-white transform transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="h-full overflow-y-auto px-4 pt-4 pb-20">
            <nav className="space-y-1">
              {navItems.map((item) =>
                item.sub ? (
                  <div key={item.label}>
                    <button
                      onClick={() =>
                        setDropdown(
                          dropdown === item.label ? null : item.label
                        )
                      }
                      className="w-full flex justify-between py-4 px-2 font-medium text-gray-900"
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 ${
                          dropdown === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {dropdown === item.label && (
                      <div className="ml-4 pl-3">
                        {item.sub.map((sub) => (
                          <NavLink
                            key={sub.to}
                            to={sub.to}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                              `block py-3 px-3 text-sm ${
                                isActive
                                  ? "text-[#0A192F] font-medium"
                                  : "text-gray-700"
                              }`
                            }
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block py-4 px-2 font-medium ${
                        isActive
                          ? "text-[#0A192F]"
                          : "text-gray-900"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Header Spacer */}
      <div className="h-16 md:h-20"></div>
    </>
  );
}

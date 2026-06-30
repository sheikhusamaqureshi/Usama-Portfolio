import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (y / max) * 100 : 0);
      setScrolled(y > 20);

      // hide on scroll down, show on scroll up (but never hide near top)
      if (y > lastY.current && y > 120) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY.current = y;

      // scroll-spy
      let current = navLinks[0].id;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) current = link.id;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleScroll = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled
            ? "bg-slate-950/80 backdrop-blur-xl border-b border-cyan-500/10 shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex justify-between items-center h-20">
            <h1
              className="group text-3xl font-extrabold tracking-tight cursor-pointer select-none"
              onClick={() => handleScroll("home")}
            >
              <span className="text-cyan-400 transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.7)]">
                Usama
              </span>
              <span className="text-white">.dev</span>
            </h1>

            <ul className="hidden md:flex gap-2 text-white">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleScroll(link.id)}
                    className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${
                      active === link.id
                        ? "text-cyan-400"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute left-4 right-4 -bottom-0.5 h-px bg-cyan-400 origin-left transition-transform duration-300 ${
                        active === link.id
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                      style={{
                        transform:
                          active === link.id ? "scaleX(1)" : "scaleX(0)",
                      }}
                    />
                  </button>
                </li>
              ))}
            </ul>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="md:hidden relative z-50 text-white text-2xl p-2 rounded-lg hover:bg-slate-800/60 active:scale-90 transition-all duration-300"
            >
              <span className="relative w-6 h-6 grid place-items-center">
                <Menu
                  size={24}
                  className={`absolute transition-all duration-300 ${
                    menuOpen
                      ? "opacity-0 rotate-90 scale-50"
                      : "opacity-100 rotate-0 scale-100"
                  }`}
                />
                <X
                  size={24}
                  className={`absolute transition-all duration-300 ${
                    menuOpen
                      ? "opacity-100 rotate-0 scale-100"
                      : "opacity-0 -rotate-90 scale-50"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
{/* 
        <div className="h-px w-full bg-slate-800/60 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-cyan-300 to-cyan-500 transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div> */}
      </nav>

      {/* Mobile overlay menu */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-opacity duration-500 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl"
          onClick={() => setMenuOpen(false)}
        />
        <ul className="relative h-full flex flex-col items-center justify-center gap-3">
          {navLinks.map((link, i) => (
            <li
              key={link.id}
              className={`overflow-hidden transition-all duration-500 ${
                menuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: menuOpen ? `${i * 70 + 100}ms` : "0ms" }}
            >
              <button
                onClick={() => handleScroll(link.id)}
                className={`text-3xl font-bold tracking-tight px-6 py-3 transition-colors duration-300 ${
                  active === link.id
                    ? "text-cyan-400"
                    : "text-slate-200 hover:text-cyan-300"
                }`}
              >
                {link.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;
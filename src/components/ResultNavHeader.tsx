import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { id: "sanskar-timeline", label: "Sanskar Plan" },
  { id: "daily-mantras", label: "Mantras" },
  { id: "consult-vidwan", label: "Consult" },
  { id: "social-share", label: "Share" },
];

const ResultNavHeader = () => {
  const [activeSection, setActiveSection] = useState("sanskar-timeline");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const offsets = navItems.map(({ id }) => {
        const el = document.getElementById(id);
        return { id, top: el ? el.getBoundingClientRect().top : Infinity };
      });

      const current = offsets.reduce((closest, item) =>
        Math.abs(item.top - 100) < Math.abs(closest.top - 100) ? item : closest
      );

      setActiveSection(current.id);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-primary/10"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-4xl mx-auto flex items-center justify-between px-4 py-3">
        
        {/* Logo / Title */}
        <span className="font-heading text-lg text-primary font-semibold tracking-wide">
          मातृ संस्कृति
        </span>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-2">
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeSection === id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-md bg-accent"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden absolute top-full right-4 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg p-2"
        >
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => {
                scrollTo(id);
                setMenuOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 rounded-md text-sm ${
                activeSection === id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent"
              }`}
            >
              {label}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default ResultNavHeader;
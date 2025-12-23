import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Section {
  id: string;
  label: string;
}

interface DotNavigationProps {
  sections: Section[];
}

export function DotNavigation({ sections }: DotNavigationProps) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || "");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show dots after scrolling a bit
      setIsVisible(window.scrollY > 100);

      // Find the current section
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 20 }}
      transition={{ duration: 0.3 }}
      className="fixed right-6 top-1/2 z-50 -translate-y-1/2 hidden md:flex flex-col gap-4"
    >
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => scrollToSection(section.id)}
          className="group relative flex items-center justify-end"
          aria-label={`Navigate to ${section.label}`}
        >
          {/* Label tooltip */}
          <span className="absolute right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-sm text-muted-foreground whitespace-nowrap bg-card/80 backdrop-blur-sm px-3 py-1 rounded-md border border-border">
            {section.label}
          </span>

          {/* Dot */}
          <motion.div
            className={cn(
              "w-3 h-3 rounded-full border-2 transition-all duration-300",
              activeSection === section.id
                ? "bg-primary border-primary scale-125"
                : "bg-transparent border-muted-foreground hover:border-primary"
            )}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
          />
        </button>
      ))}
    </motion.nav>
  );
}

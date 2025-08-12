import { useState, useEffect } from "react";
import { Code } from "lucide-react";

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
          current = section.getAttribute("id") || "";
        }
      });
      
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2 hover-lift">
            <div className="w-8 h-8 bg-electric-cyan rounded-lg flex items-center justify-center animate-rotate-glow hover-wobble">
              <Code className="text-deep-blue text-lg" />
            </div>
            <span className="text-xl font-bold neon-text animate-text-glow hover-neon">HackX</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {[
                { id: "#about", label: "About" },
                { id: "#stages", label: "Stages" },
                { id: "#venue", label: "Venue" },
                { id: "#prizes", label: "Prizes" },
                { id: "#contact", label: "Contact" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`hover:text-electric-cyan transition-all duration-300 hover-lift hover-neon relative ${
                    activeSection === link.id.substring(1) ? "text-electric-cyan animate-text-glow" : "hover-wobble"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          
          <button className="md:hidden text-white">
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>
    </nav>
  );
}

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Code } from "lucide-react";

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("");
  const [isOpen, setIsOpen] = useState(false);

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
          <div className="flex items-center space-x-3 hover-lift">
            <img 
              src="@assets/image_1755191629126.png" 
              alt="HackX Logo" 
              className="h-10 w-auto hover-wobble"
            />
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
          
          <div className="md:hidden">
            <Button
              variant="ghost"
              onClick={() => setIsOpen(!isOpen)}
              className="text-electric-cyan hover:bg-electric-cyan/10 p-2"
              data-testid="button-mobile-menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden glass-morphism border-t border-gray-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                { id: "#about", label: "About" },
                { id: "#stages", label: "Stages" },
                { id: "#venue", label: "Venue" },
                { id: "#prizes", label: "Prizes" },
                { id: "#contact", label: "Contact" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    scrollToSection(link.id);
                    setIsOpen(false);
                  }}
                  className="block px-3 py-2 text-base font-medium text-white hover:text-electric-cyan hover:bg-electric-cyan/10 rounded-md transition-all duration-300 w-full text-left"
                  data-testid={`link-mobile-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

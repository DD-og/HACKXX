import { useState, useEffect } from "react";
import { Rocket, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FloatingActionButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsExpanded(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setIsExpanded(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isExpanded && (
        <div className="absolute bottom-16 right-0 bg-card glass-morphism rounded-2xl p-4 mb-2 animate-slide-in-right">
          <div className="flex flex-col space-y-2 min-w-[180px]">
            <Button
              onClick={() => scrollToSection("#register")}
              variant="ghost"
              className="justify-start text-electric-cyan hover:bg-electric-cyan/20"
            >
              Register Now
            </Button>
            <Button
              onClick={() => scrollToSection("#about")}
              variant="ghost"
              className="justify-start text-gray-300 hover:bg-gray-700"
            >
              Learn More
            </Button>
            <Button
              onClick={() => scrollToSection("#stages")}
              variant="ghost"
              className="justify-start text-gray-300 hover:bg-gray-700"
            >
              View Stages
            </Button>
            <Button
              onClick={() => scrollToSection("#contact")}
              variant="ghost"
              className="justify-start text-gray-300 hover:bg-gray-700"
            >
              Contact Us
            </Button>
          </div>
        </div>
      )}
      
      <Button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-14 h-14 rounded-full bg-gradient-to-r from-electric-cyan to-neon-green hover:from-neon-green hover:to-electric-cyan text-deep-blue shadow-lg hover:shadow-xl transition-all duration-300 animate-float ${
          isExpanded ? "rotate-45" : ""
        }`}
      >
        {isExpanded ? <X className="w-6 h-6" /> : <Rocket className="w-6 h-6" />}
      </Button>
    </div>
  );
}
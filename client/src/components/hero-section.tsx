import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedBackground from "./animated-background";


export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });



  useEffect(() => {
    const targetDate = new Date("2025-08-15T00:00:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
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
    <section id="hero" className="relative min-h-screen flex items-center justify-center cyber-grid">
      <AnimatedBackground />
      
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-center mb-6">
            <img 
              src="@assets/image_1755191629126.png" 
              alt="HackX Logo" 
              className="h-32 sm:h-40 lg:h-48 w-auto animate-pulse-neon hover-neon animate-zoom-in"
            />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-4 lg:mb-6 leading-tight">
            <span className="block typewriter animate-pulse-neon hover-neon animate-wave">2025</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-electric-cyan mb-3 lg:mb-4 animate-slide-in-left animate-text-glow hover-lift">
            Industry Problem Solvers
          </p>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 lg:mb-8 animate-slide-in-right hover-neon leading-relaxed max-w-3xl mx-auto">
            Bridging Innovation and Reality at <span className="text-electric-cyan animate-shimmer">Nirma University</span>
          </p>
        </div>
        
        {/* Countdown Timer - Mobile Optimized */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12 max-w-4xl mx-auto px-2">
          {Object.entries(timeLeft).map(([unit, value], index) => (
            <div 
              key={unit} 
              className="glass-morphism rounded-xl p-3 sm:p-4 lg:p-6 text-center animate-bounce-in hover-lift hover-glow animate-scale-pulse animate-neon-border"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-neon-green animate-shimmer animate-text-glow leading-none mb-1">{value}</div>
              <div className="text-xs sm:text-sm text-gray-400 capitalize hover-neon">{unit}</div>
            </div>
          ))}
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center animate-fade-in-up w-full max-w-md sm:max-w-none mx-auto" style={{ animationDelay: "1s" }}>
          <Button 
            onClick={() => window.open("https://forms.google.com/", "_blank")}
            className="bg-gradient-to-r from-electric-cyan to-neon-green hover:from-neon-green hover:to-electric-cyan text-deep-blue px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold hover-lift hover-glow animate-scale-pulse animate-shimmer w-full sm:w-auto"
            data-testid="button-register-hero"
          >
            Register Now
          </Button>
          <Button 
            variant="outline"
            onClick={() => scrollToSection("#about")}
            className="border-2 border-electric-cyan text-electric-cyan px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:bg-electric-cyan hover:text-deep-blue animate-neon-border hover-rotate w-full sm:w-auto"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
        

      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-electric-cyan text-2xl" />
      </div>
    </section>
  );
}

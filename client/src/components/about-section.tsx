import { Trophy, Building, Handshake } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function AboutSection() {
  const titleRef = useScrollReveal();
  const contentRef = useScrollReveal();
  const benefits = [
    {
      icon: Trophy,
      title: "National Recognition",
      description: "Participate in a prestigious national competition culminating at the AISYWLC Conference with industry leaders.",
    },
    {
      icon: Building,
      title: "Real Industry Problems",
      description: "Engage with partner companies in Finance, AI, Cybersecurity, Healthcare, and Manufacturing domains.",
    },
    {
      icon: Handshake,
      title: "Entrepreneurial Development",
      description: "Receive incubation support, mentorship, and networking opportunities to bring innovations to market.",
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={titleRef} className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 neon-text animate-pulse-neon">
            Industry Problem Solvers
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A revolutionary three-stage national hackathon designed to bridge the gap between academic innovation and industry needs. Students engage directly with industries, develop tangible solutions, and present to industry leaders for real-world impact.
          </p>
        </div>
        
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center scroll-reveal">
          <div className="space-y-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div 
                  key={index} 
                  className="glass-morphism rounded-2xl p-8 hover:scale-105 transition-all duration-500 animate-slide-in-left"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-electric-cyan rounded-xl flex items-center justify-center mr-4 animate-rotate-glow">
                      <IconComponent className="text-deep-blue text-xl" />
                    </div>
                    <h3 className="text-2xl font-bold">{benefit.title}</h3>
                  </div>
                  <p className="text-gray-300">{benefit.description}</p>
                </div>
              );
            })}
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Tech innovation abstract visualization" 
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/50 to-transparent rounded-2xl"></div>
            
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-neon-green/20 rounded-full animate-float"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-electric-cyan/20 rounded-full animate-float" style={{ animationDelay: "1s" }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}

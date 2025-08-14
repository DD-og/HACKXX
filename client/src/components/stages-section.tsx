import { Search, Lightbulb, Rocket } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import MatrixRain from "./matrix-rain";

export default function StagesSection() {
  const titleRef = useScrollReveal();
  const stages = [
    {
      number: 1,
      icon: Search,
      title: "Problem Identification",
      subtitle: "Institute Level",
      timeline: "15 August - 15 September 2025",
      description: "Industry engagement and real-world challenge documentation",
      features: [
        "Partner industry collaboration (Finance, AI, Cybersecurity, Healthcare)",
        "Independent industry engagement option",
        "Maximum 5 teams per company (first-come, first-served)",
        "Comprehensive problem documentation required",
        "WIE SBNU manages official correspondence",
      ],
      image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Students collaborating on problem identification",
      bgColor: "bg-electric-cyan",
      textColor: "text-electric-cyan",
    },
    {
      number: 2,
      icon: Lightbulb,
      title: "Solution Design & Screening",
      subtitle: "State Level",
      timeline: "30 September - 25 October 2025",
      description: "Innovative solution development and expert evaluation",
      features: [
        "Detailed solution proposals and flowcharts",
        "Evaluation by collaborating universities",
        "Assessment on feasibility, innovation, scalability",
        "Focus on conceptualization and planning",
        "Industry panel screening process",
      ],
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Innovation and solution design process",
      bgColor: "bg-neon-green",
      textColor: "text-neon-green",
    },
    {
      number: 3,
      icon: Rocket,
      title: "Proof-of-Concept & Demonstration",
      subtitle: "AISYWLC Conference",
      timeline: "Conference Presentation",
      description: "Hardware realization and industry demonstration",
      features: [
        "Tangible proof-of-concept development",
        "Support and resources for prototype building",
        "Demonstration to industry leaders",
        "Evaluation on functionality and innovation",
        "Entrepreneurial development and incubation support",
      ],
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Conference presentation and industry networking",
      bgColor: "bg-gradient-to-r from-electric-cyan to-neon-green",
      textColor: "text-transparent bg-gradient-to-r from-electric-cyan to-neon-green bg-clip-text",
    },
  ];

  return (
    <section id="stages" className="py-20 cyber-grid relative overflow-hidden">
      <MatrixRain />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={titleRef} className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 neon-text animate-pulse-neon">
            Three-Stage Journey
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-fade-in-up">
            A carefully designed progression from problem identification to final prototype demonstration.
          </p>
        </div>
        
        {/* Interactive Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-electric-cyan via-neon-green to-electric-cyan transform md:-translate-x-1/2"></div>
          
          {stages.map((stage, index) => {
            const IconComponent = stage.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div key={index} className="relative flex flex-col md:flex-row items-center mb-20 last:mb-0">
                <div className={`md:w-1/2 ${isEven ? 'md:pr-12 order-2 md:order-1' : 'md:pl-12 order-3'}`}>
                  <div className={`glass-morphism rounded-2xl p-8 hover:scale-105 transition-transform duration-500 animate-slide-in-${isEven ? 'left' : 'right'} ${isEven ? 'ml-16 md:ml-0' : 'mr-16 md:mr-0'}`}
                    style={{ animationDelay: `${index * 0.3}s` }}
                  >
                    <div className="flex items-center mb-4">
                      <div className={`w-16 h-16 ${stage.bgColor} rounded-2xl flex items-center justify-center mr-4 animate-rotate-glow`}>
                        <IconComponent className="text-deep-blue text-2xl" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">Stage {stage.number}</h3>
                        <p className={stage.textColor}>{stage.subtitle}</p>
                        <p className="text-sm text-gray-400">{stage.timeline}</p>
                      </div>
                    </div>
                    <h4 className="text-xl font-semibold mb-4">{stage.title}</h4>
                    <p className="text-gray-300 mb-4">{stage.description}</p>
                    <ul className="text-sm text-gray-400 space-y-2">
                      {stage.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center animate-fade-in-up" style={{ animationDelay: `${(index * 0.3) + (featureIndex * 0.1)}s` }}>
                          <div className={`w-2 h-2 rounded-full ${stage.number === 3 ? 'bg-neon-green' : 'bg-electric-cyan'} mr-2 animate-pulse`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className={`w-16 h-16 ${stage.bgColor} rounded-full flex items-center justify-center relative z-10 ${isEven ? 'order-1 md:order-2' : 'order-1 md:order-2'} mb-4 md:mb-0 ${stage.number === 3 ? 'animate-glow' : ''}`}>
                  <div className="w-8 h-8 bg-deep-blue rounded-full flex items-center justify-center">
                    <span className={`${stage.number === 3 ? 'text-white' : stage.textColor} font-bold`}>{stage.number}</span>
                  </div>
                </div>
                
                <div className={`md:w-1/2 ${isEven ? 'md:pl-12 order-3' : 'md:pr-12 order-2'}`}>
                  <img 
                    src={stage.image}
                    alt={stage.alt}
                    className="rounded-2xl shadow-lg w-full"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

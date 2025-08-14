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
        <div ref={titleRef} className="text-center mb-12 lg:mb-16 scroll-reveal">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 neon-text animate-pulse-neon">
            Three-Stage Journey
          </h2>
          <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto animate-fade-in-up leading-relaxed">
            A carefully designed progression from problem identification to final prototype demonstration.
          </p>
        </div>
        
        {/* Interactive Timeline */}
        <div className="relative">
          {/* Simplified timeline for mobile */}
          
          {stages.map((stage, index) => {
            const IconComponent = stage.icon;
            
            return (
              <div key={index} className="relative flex flex-col items-center mb-16 lg:mb-20 last:mb-0">
                {/* Mobile-first single column design */}
                <div className="w-full max-w-4xl">
                  <div className={`glass-morphism rounded-2xl p-6 lg:p-8 hover:scale-105 transition-transform duration-500 animate-slide-in-left`}
                    style={{ animationDelay: `${index * 0.3}s` }}
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center mb-6">
                      <div className={`w-16 h-16 ${stage.bgColor} rounded-2xl flex items-center justify-center mr-0 sm:mr-4 mb-4 sm:mb-0 mx-auto sm:mx-0`}>
                        <IconComponent className="text-deep-blue text-2xl" />
                      </div>
                      <div className="text-center sm:text-left w-full">
                        <h3 className="text-xl lg:text-2xl font-bold">Stage {stage.number}</h3>
                        <p className={`${stage.textColor} text-sm lg:text-base`}>{stage.subtitle}</p>
                        <p className="text-xs lg:text-sm text-gray-400">{stage.timeline}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                      <div>
                        <h4 className="text-lg lg:text-xl font-semibold mb-3 lg:mb-4">{stage.title}</h4>
                        <p className="text-gray-300 mb-4 text-sm lg:text-base leading-relaxed">{stage.description}</p>
                        <ul className="text-xs lg:text-sm text-gray-400 space-y-2">
                          {stage.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-start animate-fade-in-up" style={{ animationDelay: `${(index * 0.3) + (featureIndex * 0.1)}s` }}>
                              <div className={`w-2 h-2 rounded-full ${stage.number === 3 ? 'bg-neon-green' : 'bg-electric-cyan'} mr-2 mt-1.5 animate-pulse flex-shrink-0`}></div>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="order-first lg:order-last">
                        <img 
                          src={stage.image}
                          alt={stage.alt}
                          className="rounded-2xl shadow-lg w-full h-48 lg:h-64 object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Timeline connector */}
                {index < stages.length - 1 && (
                  <div className="w-1 h-8 bg-gradient-to-b from-electric-cyan to-transparent mt-8 opacity-50"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

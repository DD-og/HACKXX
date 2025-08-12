import { Trophy, Medal, Award, Lightbulb, Users, Smartphone, Leaf } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function PrizesSection() {
  const titleRef = useScrollReveal();
  const prizesRef = useScrollReveal();
  const mainPrizes = [
    {
      position: "1st Place",
      icon: Trophy,
      amount: "₹1,00,000",
      color: "neon-green",
      bgColor: "bg-gradient-to-r from-neon-green to-electric-cyan",
      textColor: "text-neon-green",
      borderColor: "border-neon-green/50",
      features: ["Cash Prize", "IEEE Certificate", "Industry Mentorship", "Job/Internship Opportunities"],
    },
    {
      position: "2nd Place",
      icon: Medal,
      amount: "₹50,000",
      color: "electric-cyan",
      bgColor: "bg-electric-cyan/20",
      textColor: "text-electric-cyan",
      borderColor: "border-electric-cyan/50",
      features: ["Cash Prize", "IEEE Certificate", "Industry Recognition", "Networking Access"],
    },
    {
      position: "3rd Place",
      icon: Award,
      amount: "₹25,000",
      color: "gray-400",
      bgColor: "bg-gray-600/20",
      textColor: "text-gray-400",
      borderColor: "border-gray-600",
      features: ["Cash Prize", "IEEE Certificate", "Recognition Certificate", "Professional Network"],
    },
  ];

  const specialAwards = [
    {
      title: "Best Innovation",
      icon: Lightbulb,
      prize: "₹15,000 + Certificate",
      color: "electric-cyan",
    },
    {
      title: "Best Team Work",
      icon: Users,
      prize: "₹10,000 + Certificate",
      color: "neon-green",
    },
    {
      title: "Best Mobile Solution",
      icon: Smartphone,
      prize: "₹10,000 + Certificate",
      color: "electric-cyan",
    },
    {
      title: "Most Sustainable",
      icon: Leaf,
      prize: "₹10,000 + Certificate",
      color: "neon-green",
    },
  ];

  return (
    <section id="prizes" className="py-20 cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={titleRef} className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 neon-text animate-pulse-neon">
            Prizes & Recognition
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-fade-in-up">
            Exceptional rewards await the most innovative problem solvers.
          </p>
        </div>
        
        <div ref={prizesRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 scroll-reveal">
          {mainPrizes.map((prize, index) => {
            const IconComponent = prize.icon;
            return (
              <div 
                key={index} 
                className={`glass-morphism rounded-2xl p-8 text-center hover:scale-110 transition-all duration-500 border-2 ${prize.borderColor} animate-bounce-in ${index === 0 ? 'animate-glow' : ''}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`w-20 h-20 ${prize.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 animate-rotate-glow`}>
                  <IconComponent className={`text-deep-blue text-3xl ${index === 0 ? '' : prize.textColor}`} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{prize.position}</h3>
                <div className={`text-4xl font-black ${prize.textColor} mb-4 animate-shimmer`}>{prize.amount}</div>
                <ul className="text-sm text-gray-400 space-y-2">
                  {prize.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center justify-center animate-fade-in-up" style={{ animationDelay: `${(index * 0.2) + (featureIndex * 0.1)}s` }}>
                      <div className={`w-2 h-2 rounded-full ${index === 0 ? 'bg-neon-green' : `bg-${prize.color}`} mr-2 animate-pulse`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        
        {/* Additional Awards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialAwards.map((award, index) => {
            const IconComponent = award.icon;
            return (
              <div key={index} className="glass-morphism rounded-xl p-6 text-center">
                <IconComponent className={`${award.color === 'electric-cyan' ? 'text-electric-cyan' : 'text-neon-green'} text-2xl mb-4 mx-auto`} />
                <h4 className="font-semibold mb-2">{award.title}</h4>
                <p className="text-sm text-gray-400">{award.prize}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Building, Award, Users, GraduationCap, Briefcase, DollarSign } from "lucide-react";

export default function WhyParticipateSection() {
  const benefits = [
    {
      icon: Building,
      title: "Real Industry Exposure",
      description: "Work directly with industry partners on actual challenges they're facing today.",
      color: "electric-cyan",
    },
    {
      icon: Award,
      title: "National Recognition",
      description: "Gain recognition from industry leaders and academic institutions across India.",
      color: "neon-green",
    },
    {
      icon: Users,
      title: "Expert Networking",
      description: "Connect with industry professionals, mentors, and like-minded innovators.",
      color: "electric-cyan",
    },
    {
      icon: GraduationCap,
      title: "Skill Development",
      description: "Enhance your technical and problem-solving skills through real-world challenges.",
      color: "neon-green",
    },
    {
      icon: Briefcase,
      title: "Career Opportunities",
      description: "Access exclusive internship and job opportunities with participating companies.",
      color: "electric-cyan",
    },
    {
      icon: DollarSign,
      title: "IEEE Funding",
      description: "Access funding opportunities and technical support from IEEE partnership.",
      color: "neon-green",
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 neon-text">
            Why Join HackX?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Unlock opportunities that go beyond traditional hackathons.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div key={index} className="glass-morphism rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:border-electric-cyan">
                <div className={`w-16 h-16 ${benefit.color === 'electric-cyan' ? 'bg-electric-cyan/20' : 'bg-neon-green/20'} rounded-2xl flex items-center justify-center mb-6`}>
                  <IconComponent className={`${benefit.color === 'electric-cyan' ? 'text-electric-cyan' : 'text-neon-green'} text-2xl`} />
                </div>
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

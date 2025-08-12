import { MapPin, Building, Bed } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VenueSection() {
  const venueFeatures = [
    {
      icon: MapPin,
      title: "Prime Location",
      description: "Sarkhej-Gandhinagar Highway, Ahmedabad, Gujarat - easily accessible from major cities.",
      color: "electric-cyan",
    },
    {
      icon: Building,
      title: "Modern Facilities",
      description: "State-of-the-art labs, high-speed internet, and collaborative spaces designed for innovation.",
      color: "neon-green",
    },
    {
      icon: Bed,
      title: "Accommodation",
      description: "On-campus hostel facilities and nearby partner hotels for out-of-state participants.",
      color: "electric-cyan",
    },
  ];

  return (
    <section id="venue" className="py-20 cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 neon-text">
              Venue: Nirma University
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Experience innovation at one of India's premier technological institutions in the vibrant city of Ahmedabad, Gujarat.
            </p>
            
            <div className="space-y-6">
              {venueFeatures.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`w-12 h-12 ${feature.color === 'electric-cyan' ? 'bg-electric-cyan/20' : 'bg-neon-green/20'} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <IconComponent className={feature.color === 'electric-cyan' ? 'text-electric-cyan' : 'text-neon-green'} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                      <p className="text-gray-400">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <Button className="mt-8 border-2 border-electric-cyan text-electric-cyan px-6 py-3 rounded-xl hover:bg-electric-cyan hover:text-deep-blue transition-all duration-300" variant="outline">
              <MapPin className="mr-2 h-4 w-4" />
              Get Directions
            </Button>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Aerial view of Nirma University campus" 
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/30 to-transparent rounded-2xl"></div>
            
            {/* Interactive Elements */}
            <div className="absolute top-4 right-4 glass-morphism rounded-xl p-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Live Campus Tour</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

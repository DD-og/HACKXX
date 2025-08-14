import { Button } from "@/components/ui/button";

export default function RegistrationSection() {
  const handleRegistration = () => {
    // Replace this URL with your actual Google Form link
    window.open("https://forms.google.com/", "_blank");
  };

  return (
    <section id="register" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 neon-text">
            Secure Your Spot
          </h2>
          <p className="text-lg lg:text-xl text-gray-300 mb-6 lg:mb-8 leading-relaxed max-w-2xl mx-auto">
            Join the next generation of industry problem solvers.
          </p>
        </div>
        
        <div className="glass-morphism rounded-2xl p-8 lg:p-12 text-center card-gradient">
          <div className="mb-6 lg:mb-8">
            <h3 className="text-xl lg:text-2xl font-bold text-electric-cyan mb-3 lg:mb-4">Ready to Transform Industries?</h3>
            <p className="text-gray-300 max-w-2xl mx-auto mb-6 lg:mb-8 text-sm lg:text-base leading-relaxed">
              Click the button below to access the registration form and secure your place in this revolutionary hackathon experience.
            </p>
          </div>
          
          <Button 
            onClick={handleRegistration}
            className="bg-gradient-to-r from-electric-cyan to-neon-green hover:from-neon-green hover:to-electric-cyan text-deep-blue px-8 lg:px-12 py-4 lg:py-6 rounded-full text-lg lg:text-xl font-bold hover-lift hover-glow animate-scale-pulse btn-primary w-full sm:w-auto"
            data-testid="button-register-form"
          >
            Open Registration Form
          </Button>
          
          <div className="mt-6 lg:mt-8">
            <p className="text-xs lg:text-sm text-gray-400">
              Registration opens on <span className="text-electric-cyan font-semibold">August 15, 2025</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
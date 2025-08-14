import { Button } from "@/components/ui/button";

export default function RegistrationSection() {
  const handleRegistration = () => {
    // Replace this URL with your actual Google Form link
    window.open("https://forms.google.com/", "_blank");
  };

  return (
    <section id="register" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 neon-text">
            Secure Your Spot
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join the next generation of industry problem solvers.
          </p>
        </div>
        
        <div className="glass-morphism rounded-2xl p-12 text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-electric-cyan mb-4">Ready to Transform Industries?</h3>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Click the button below to access the registration form and secure your place in this revolutionary hackathon experience.
            </p>
          </div>
          
          <Button 
            onClick={handleRegistration}
            className="bg-gradient-to-r from-electric-cyan to-neon-green hover:from-neon-green hover:to-electric-cyan text-deep-blue px-12 py-6 rounded-full text-xl font-bold hover-lift hover-glow animate-scale-pulse"
            data-testid="button-register-form"
          >
            Open Registration Form
          </Button>
          
          <div className="mt-8">
            <p className="text-sm text-gray-400">
              Registration opens on <span className="text-electric-cyan">August 15, 2025</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
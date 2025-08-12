import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { insertNewsletterSubscriptionSchema, type InsertNewsletterSubscription } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const newsletterMutation = useMutation({
    mutationFn: async (data: InsertNewsletterSubscription) => {
      const response = await apiRequest("POST", "/api/newsletter/subscribe", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Successfully Subscribed!",
        description: "You'll receive the latest HackX updates in your inbox.",
      });
      setEmail("");
    },
    onError: (error: any) => {
      toast({
        title: "Subscription Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      newsletterMutation.mutate({ email });
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const footerLinks = {
    quickLinks: [
      { label: "About HackX", href: "#about" },
      { label: "Three Stages", href: "#stages" },
      { label: "Venue Info", href: "#venue" },
      { label: "Prizes", href: "#prizes" },
    ],
    support: [
      { label: "FAQ", href: "#faq" },
      { label: "Contact Us", href: "#contact" },
      { label: "Guidelines", href: "#" },
      { label: "Code of Conduct", href: "#" },
    ],
    legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  };

  return (
    <footer className="py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-electric-cyan rounded-lg flex items-center justify-center">
                <Code className="text-deep-blue text-lg" />
              </div>
              <span className="text-xl font-bold neon-text">HackX</span>
            </div>
            <p className="text-gray-400 mb-4">
              Where Innovation Meets Industry - Bridging the gap between academic excellence and real-world solutions.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-electric-cyan">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="hover:text-electric-cyan transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-neon-green">Support</h4>
            <ul className="space-y-2 text-gray-400">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith("#") && link.href !== "#" ? (
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="hover:text-neon-green transition-colors"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a href={link.href} className="hover:text-neon-green transition-colors">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-electric-cyan">Stay Updated</h4>
            <p className="text-gray-400 mb-4 text-sm">Subscribe to get the latest updates about HackX 2025.</p>
            <form onSubmit={handleNewsletterSubscribe} className="flex space-x-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-card-bg border-gray-600 text-sm focus:border-electric-cyan"
              />
              <Button 
                type="submit"
                disabled={newsletterMutation.isPending}
                className="bg-electric-cyan text-deep-blue px-4 py-2 text-sm font-medium hover:bg-electric-cyan/90 transition-colors"
              >
                {newsletterMutation.isPending ? "..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 HackX. All rights reserved. | Powered by Nirma University & IEEE
          </p>
          <div className="flex space-x-4 text-sm text-gray-400">
            {footerLinks.legal.map((link, index) => (
              <a key={index} href={link.href} className="hover:text-electric-cyan transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

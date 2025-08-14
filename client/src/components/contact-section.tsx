import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Mail, Phone, MapPin, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { SiX, SiLinkedin, SiInstagram, SiDiscord } from "react-icons/si";

export default function ContactSection() {
  const { toast } = useToast();

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Send Message",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactMessage) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      info: "info@hackx2025.com",
      color: "electric-cyan",
    },
    {
      icon: Phone,
      title: "Phone",
      info: "+91 98765 43210",
      color: "neon-green",
    },
    {
      icon: MapPin,
      title: "Address",
      info: "Nirma University, Sarkhej-Gandhinagar Highway, Ahmedabad, Gujarat 382481",
      color: "electric-cyan",
    },
  ];

  const socialLinks = [
    { icon: SiX, href: "#", color: "electric-cyan" },
    { icon: SiLinkedin, href: "#", color: "electric-cyan" },
    { icon: SiInstagram, href: "#", color: "electric-cyan" },
    { icon: SiDiscord, href: "#", color: "electric-cyan" },
  ];

  return (
    <section id="contact" className="py-20 cyber-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 neon-text">
            Get In Touch
          </h2>
          <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Have questions? We're here to help you join the revolution.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="glass-morphism rounded-2xl p-6 lg:p-8">
              <h3 className="text-xl lg:text-2xl font-bold mb-4 lg:mb-6 text-electric-cyan text-center lg:text-left">Contact Information</h3>
              
              <div className="space-y-4 lg:space-y-6">
                {contactInfo.map((contact, index) => {
                  const IconComponent = contact.icon;
                  return (
                    <div key={index} className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-4 text-center sm:text-left">
                      <div className={`w-12 h-12 ${contact.color === 'electric-cyan' ? 'bg-electric-cyan/20' : 'bg-neon-green/20'} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <IconComponent className={contact.color === 'electric-cyan' ? 'text-electric-cyan' : 'text-neon-green'} />
                      </div>
                      <div>
                        <p className="font-semibold text-sm lg:text-base">{contact.title}</p>
                        <p className="text-gray-400 text-xs lg:text-sm break-all sm:break-normal">{contact.info}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Social Media */}
              <div className="mt-8 pt-8 border-t border-gray-600">
                <h4 className="font-semibold mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        className="w-10 h-10 bg-electric-cyan/20 rounded-xl flex items-center justify-center hover:bg-electric-cyan/40 transition-colors"
                      >
                        <IconComponent className="text-electric-cyan" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
            
            {/* IEEE Partnership */}
            <div className="glass-morphism rounded-2xl p-8">
              <h4 className="text-xl font-bold mb-4 text-neon-green">IEEE Partnership</h4>
              <p className="text-gray-400 mb-4">
                HackX is proudly supported by IEEE, providing participants with access to technical resources and professional networking opportunities.
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-neon-green/20 rounded-xl flex items-center justify-center">
                  <Tag className="text-neon-green text-xl" />
                </div>
                <div>
                  <p className="font-semibold">IEEE Certification</p>
                  <p className="text-sm text-gray-400">All participants receive IEEE certificates</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="glass-morphism rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-electric-cyan">Send Message</h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your full name" 
                            {...field}
                            className="bg-card-bg border-gray-600 focus:border-electric-cyan"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                          <Input 
                            type="email"
                            placeholder="your@email.com" 
                            {...field}
                            className="bg-card-bg border-gray-600 focus:border-electric-cyan"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject *</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="What's this about?" 
                          {...field}
                          className="bg-card-bg border-gray-600 focus:border-electric-cyan"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message *</FormLabel>
                      <FormControl>
                        <Textarea 
                          rows={5}
                          placeholder="Tell us how we can help you..."
                          {...field}
                          className="bg-card-bg border-gray-600 focus:border-electric-cyan resize-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-gradient-to-r from-electric-cyan to-neon-green text-deep-blue py-3 font-bold hover:scale-105 transition-transform duration-300"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}

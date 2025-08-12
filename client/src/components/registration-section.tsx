import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { insertRegistrationSchema, type InsertRegistration } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

const availableSkills = [
  "Web Development",
  "Mobile Apps",
  "AI/ML",
  "IoT",
  "Blockchain",
  "Data Science",
  "UI/UX Design",
  "Backend Development",
];

export default function RegistrationSection() {
  const [step, setStep] = useState(1);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertRegistration>({
    resolver: zodResolver(insertRegistrationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      university: "",
      yearOfStudy: "",
      teamName: "",
      teamSize: "",
      skills: [],
    },
  });

  const registrationMutation = useMutation({
    mutationFn: async (data: InsertRegistration) => {
      const response = await apiRequest("POST", "/api/registrations", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Registration Successful!",
        description: "Welcome to HackX 2025! You'll receive a confirmation email shortly.",
      });
      form.reset();
      setStep(1);
      queryClient.invalidateQueries({ queryKey: ["/api/registrations/count"] });
    },
    onError: (error: any) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertRegistration) => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      registrationMutation.mutate(data);
    }
  };

  const goToPreviousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const renderProgressIndicator = () => (
    <div className="flex items-center justify-between mb-8">
      {[1, 2, 3].map((stepNumber) => (
        <div key={stepNumber} className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
            stepNumber <= step 
              ? "bg-electric-cyan text-deep-blue" 
              : "bg-gray-600 text-gray-400"
          }`}>
            {stepNumber}
          </div>
          {stepNumber < 3 && (
            <div className={`w-12 h-1 ml-2 ${
              stepNumber < step ? "bg-electric-cyan" : "bg-gray-600"
            }`}></div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <section id="register" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 neon-text">
            Secure Your Spot
          </h2>
          <p className="text-xl text-gray-300">
            Join the next generation of industry problem solvers.
          </p>
        </div>
        
        <div className="glass-morphism rounded-2xl p-8">
          {renderProgressIndicator()}
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-electric-cyan">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your full name" 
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
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="your.email@university.edu" 
                              {...field}
                              className="bg-card-bg border-gray-600 focus:border-electric-cyan"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="university"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>University/Institution *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your institution name" 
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
                      name="yearOfStudy"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Year of Study *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-card-bg border-gray-600 focus:border-electric-cyan">
                                <SelectValue placeholder="Select year" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1st Year">1st Year</SelectItem>
                              <SelectItem value="2nd Year">2nd Year</SelectItem>
                              <SelectItem value="3rd Year">3rd Year</SelectItem>
                              <SelectItem value="4th Year">4th Year</SelectItem>
                              <SelectItem value="Graduate">Graduate</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-electric-cyan">Team Information</h3>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="teamName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Team Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Choose a creative team name" 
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
                      name="teamSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Team Size</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-card-bg border-gray-600 focus:border-electric-cyan">
                                <SelectValue placeholder="Select team size" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Individual (1 member)">Individual (1 member)</SelectItem>
                              <SelectItem value="Small Team (2-3 members)">Small Team (2-3 members)</SelectItem>
                              <SelectItem value="Large Team (4-5 members)">Large Team (4-5 members)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-neon-green">Skills & Interests</h3>
                  <FormField
                    control={form.control}
                    name="skills"
                    render={() => (
                      <FormItem>
                        <FormLabel>Select your skills (optional)</FormLabel>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {availableSkills.map((skill) => (
                            <FormField
                              key={skill}
                              control={form.control}
                              name="skills"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={skill}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(skill)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...field.value, skill])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== skill
                                                )
                                              )
                                        }}
                                        className="border-gray-600 data-[state=checked]:bg-electric-cyan"
                                      />
                                    </FormControl>
                                    <FormLabel className="text-sm font-normal cursor-pointer">
                                      {skill}
                                    </FormLabel>
                                  </FormItem>
                                )
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
              
              <div className="flex justify-between items-center pt-8">
                <Button 
                  type="button" 
                  onClick={goToPreviousStep}
                  variant="outline"
                  disabled={step === 1}
                  className="px-6 py-3 border-gray-600 text-gray-400 hover:border-electric-cyan hover:text-electric-cyan"
                >
                  Previous
                </Button>
                <Button 
                  type="submit"
                  disabled={registrationMutation.isPending}
                  className="bg-gradient-to-r from-electric-cyan to-neon-green text-deep-blue px-8 py-3 font-bold hover:scale-105 transition-transform duration-300"
                >
                  {registrationMutation.isPending 
                    ? "Processing..." 
                    : step === 3 
                      ? "Submit Registration" 
                      : "Next Step"
                  }
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "Who can participate in HackX?",
      answer: "HackX is open to all undergraduate and graduate students from recognized universities and institutions across India. Teams can have 1-5 members from the same or different institutions.",
    },
    {
      question: "What are the three stages of HackX?",
      answer: "Stage 1: Problem Identification at institute level (Aug-Sep), Stage 2: Solution Design & Screening at state level, and Stage 3: Proof-of-Concept demonstration at the national conference.",
    },
    {
      question: "Is there any registration fee?",
      answer: "No, registration for HackX is completely free. This is made possible through our partnership with IEEE and supporting industry partners.",
    },
    {
      question: "What kind of problems will we work on?",
      answer: "You'll work on real industry challenges provided by our partner companies. These range from tech solutions in healthcare, finance, agriculture, smart cities, and sustainability to emerging technologies like AI/ML and IoT.",
    },
    {
      question: "Do I need prior hackathon experience?",
      answer: "No prior hackathon experience is required. We welcome beginners and provide mentorship throughout all three stages. The focus is on learning and applying your skills to solve real problems.",
    },
    {
      question: "What support is provided during the event?",
      answer: "Participants receive mentorship from industry experts, access to technical resources, meals and accommodation support, and 24/7 technical assistance during the intensive phases.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section id="faq" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 neon-text">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-300">
            Everything you need to know about HackX 2025.
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-morphism rounded-2xl overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-semibold">{faq.question}</span>
                <ChevronDown 
                  className={`text-electric-cyan transition-transform duration-300 ${
                    openFAQ === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div 
                className={`px-6 pb-4 text-gray-400 transition-all duration-300 ${
                  openFAQ === index ? "block" : "hidden"
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

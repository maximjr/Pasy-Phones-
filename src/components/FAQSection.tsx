import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";

const faqs = [
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day hassle-free return policy. If you're not completely satisfied with your purchase, you can return it in its original packaging for a full refund or exchange."
  },
  {
    question: "How does the trade-in program work?",
    answer: "Simply answer a few questions about your current device to get an estimated value. Once you receive your new device, use the prepaid shipping kit to send us your old phone. We'll verify its condition and apply the credit to your original payment method."
  },
  {
    question: "Do your products come with a warranty?",
    answer: "Yes, all our devices come with a standard 1-year limited warranty covering manufacturing defects. You can also purchase extended protection plans during checkout for accidental damage coverage."
  },
  {
    question: "How long does shipping take?",
    answer: "Standard shipping takes 3-5 business days. We also offer expedited 2-day and overnight shipping options at checkout. All orders are fully trackable."
  },
  {
    question: "Are your phones unlocked?",
    answer: "Yes, all smartphones purchased directly through our store are unlocked and compatible with major carriers worldwide. Simply insert your active SIM card to get started."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">Frequently Asked Questions</h2>
          <p className="text-gray-500 mt-4">Everything you need to know about purchasing and shipping.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index} 
                className="border border-border rounded-2xl overflow-hidden transition-colors hover:border-gray-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="font-medium text-lg">{faq.question}</span>
                  <ChevronDown 
                    className={cn(
                      "h-5 w-5 text-gray-400 transition-transform duration-300 shrink-0", 
                      isOpen && "transform rotate-180 text-black"
                    )} 
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

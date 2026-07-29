import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Verified Buyer",
    content: "The delivery was incredibly fast and the packaging felt so premium. My new Pasy X1 Pro is everything I wanted and more. Best commerce experience I've had.",
    rating: 5,
  },
  {
    id: 2,
    name: "David Chen",
    role: "Tech Enthusiast",
    content: "I was skeptical about the trade-in process, but it was flawless. Got my estimate, shipped my old phone, and received my credit within days. Highly recommended.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Verified Buyer",
    content: "Customer support was super helpful when I had a question about the accessory bundle. The quality of the products is top-notch. I will definitely be a returning customer.",
    rating: 5,
  }
];

export default function ReviewsSection() {
  return (
    <section className="py-24 bg-gray-50 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">What Our Clients Say</h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Trusted by thousands of tech enthusiasts worldwide.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-border shadow-sm flex flex-col"
            >
              <div className="flex items-center gap-1 mb-6 text-yellow-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed flex-1 mb-8 text-lg font-light">"{review.content}"</p>
              <div>
                <h4 className="font-medium">{review.name}</h4>
                <p className="text-sm text-gray-500 font-mono mt-1">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

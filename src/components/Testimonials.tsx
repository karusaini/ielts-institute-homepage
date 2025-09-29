import { motion, type Variants } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";

interface Testimonial {
  name: string;
  review: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Khan",
    review:
      "IELTSPro helped me improve my speaking and writing scores tremendously. The AI scoring was a game-changer!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Amit Verma",
    review:
      "The mock tests simulated the real exam perfectly. I felt confident on test day thanks to their guidance.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Priya Singh",
    review:
      "Personalized coaching and feedback helped me identify weak areas. Highly recommend IELTSPro!",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-20 px-6 md:px-20 bg-indigo-50 relative overflow-hidden"
    >
      <motion.div
        className="absolute -top-12 -left-12 w-36 h-36 bg-indigo-100 rounded-full blur-3xl opacity-30"
        animate={{ y: [0, -20, 0], x: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-12 -right-12 w-32 h-32 bg-purple-100 rounded-full blur-3xl opacity-30"
        animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="text-center mb-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          What Our Students Say
        </h2>
        <p className="text-gray-700 mt-4 max-w-2xl mx-auto text-sm md:text-base">
          Real feedback from students who achieved their dream IELTS band
          scores.
        </p>
      </div>

      <motion.div
        className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{
              scale: 1.05,
              y: -5,
              boxShadow: "0px 20px 30px rgba(99,102,241,0.2)",
            }}
          >
            <Card className="bg-white rounded-xl shadow-md transition-all cursor-pointer border border-transparent hover:border-indigo-400">
              <CardHeader className="flex flex-col items-center text-center">
                <Avatar className="w-16 h-16 mb-4">
                  <AvatarImage
                    src={testimonial.avatar}
                    alt={testimonial.name}
                  />
                  <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                </Avatar>
                <CardTitle className="text-indigo-600">
                  {testimonial.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-700 text-sm md:text-base mb-4">
                "{testimonial.review}"
              </CardContent>

              <div className="flex justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-indigo-600 hover:bg-indigo-50 border border-indigo-100 cursor-pointer"
                >
                  Read More
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

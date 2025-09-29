import { FaComments, FaFileAlt, FaRobot, FaUserGraduate } from "react-icons/fa";
import { motion } from "framer-motion";
import { Card, CardTitle, CardDescription } from "./ui/card";

export default function FeatureSection() {
  const features = [
    {
      icon: <FaComments className="text-indigo-600 w-6 h-6" />,
      title: "Speaking Practice",
      description:
        "Interactive sessions with certified IELTS trainers to improve your speaking skills.",
    },
    {
      icon: <FaFileAlt className="text-indigo-600 w-6 h-6" />,
      title: "Mock Tests",
      description:
        "Simulate real IELTS exams to track your progress and improve performance.",
    },
    {
      icon: <FaRobot className="text-indigo-600 w-6 h-6" />,
      title: "AI Band Score",
      description:
        "Get instant AI-based scoring to identify your strengths and weaknesses.",
    },
    {
      icon: <FaUserGraduate className="text-indigo-600 w-6 h-6" />,
      title: "Personalized Guidance",
      description:
        "Custom learning plan tailored to your level, goals, and pace, achieve scores efficiently.",
    },
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="features"
      className="py-20 px-6 md:px-20 bg-white relative overflow-hidden"
    >
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-100 rounded-full blur-3xl opacity-30 animate-pulse hidden md:block"></div>
      <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-purple-100 rounded-full blur-3xl opacity-30 animate-pulse hidden md:block"></div>

      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Our Features
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm md:text-base">
          Everything you need to achieve your desired IELTS band score
          efficiently.
        </p>
      </div>

      <motion.div
        className="grid gap-8 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{
              scale: 1.05,
              y: -5,
              boxShadow: "0px 25px 40px rgba(99,102,241,0.15)",
            }}
            className="cursor-pointer"
          >
            <Card className="p-6 text-center border border-gray-100 hover:border-indigo-200 transition-all rounded-xl shadow-sm hover:shadow-md">
              <div className="mx-auto w-16 h-16 flex items-center justify-center bg-indigo-50 rounded-full mb-4">
                {feature.icon}
              </div>
              <CardTitle className="text-lg font-semibold mb-2">
                {feature.title}
              </CardTitle>
              <CardDescription className="text-gray-600 text-sm md:text-base">
                {feature.description}
              </CardDescription>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

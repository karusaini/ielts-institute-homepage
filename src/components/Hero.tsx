import { Button } from "./ui/button";
import HeroImage from "../assets/hero-imagee.png";
import { motion } from "framer-motion";
import { scroller } from "react-scroll";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    scroller.scrollTo(sectionId, {
      smooth: true,
      duration: 600,
      offset: -80,
    });
  };

  return (
    <section
      id="home"
      className="relative flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-20 md:py-28 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden"
    >
      <motion.div
        className="md:w-1/2 flex flex-col items-center text-center mt-10 md:mt-0 z-10"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-snug">
          Boost Your <span className="text-indigo-600">IELTS Score</span>
        </h1>

        <p className="text-gray-700 text-base sm:text-lg mb-6 max-w-md">
          Join <span className="font-semibold text-indigo-600">IELTSPro</span>{" "}
          for personalized training, AI-powered scoring, expert mock tests, and
          step-by-step guidance to achieve your dream band score.
        </p>

        <div className="flex justify-center gap-4 mt-6">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg shadow-lg hover:bg-indigo-700 transition-all cursor-pointer"
            >
              Join Now
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => scrollToSection("features")}
              className="border border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg hover:bg-indigo-50 transition-all cursor-pointer"
            >
              Learn More
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="md:w-1/2 flex justify-center relative mb-10 md:mb-0"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={HeroImage}
          alt="Student preparing for IELTS"
          className="rounded-xl shadow-2xl w-full max-w-sm md:max-w-md lg:max-w-lg object-cover relative z-10"
        />

        <div className="absolute -top-6 -right-6 w-28 h-28 bg-purple-200 rounded-full blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute -bottom-8 -left-6 w-32 h-32 bg-indigo-200 rounded-full blur-3xl opacity-40 animate-pulse"></div>
      </motion.div>

      <motion.div
        className="absolute top-12 left-12 w-20 h-20 bg-indigo-100 rounded-full blur-2xl opacity-40"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-12 right-12 w-16 h-16 bg-purple-100 rounded-full blur-2xl opacity-40"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
    </section>
  );
}

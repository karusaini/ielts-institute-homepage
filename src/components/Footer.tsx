import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function FooterSection() {
  const socialIcons = [
    { icon: <FaFacebookF />, link: "#" },
    { icon: <FaTwitter />, link: "#" },
    { icon: <FaInstagram />, link: "#" },
    { icon: <FaLinkedinIn />, link: "#" },
  ];

  return (
    <footer className="bg-indigo-600 text-white py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-4 text-center md:text-left">
        <div>
          <h2 className="text-2xl font-bold mb-4">IELTSProo</h2>
          <p className="text-gray-200">
            Helping students achieve their dream IELTS band score with expert
            guidance.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#home" className="hover:text-indigo-300 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#features" className="hover:text-indigo-300 transition">
                Features
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                className="hover:text-indigo-300 transition"
              >
                Testimonials
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-indigo-300 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Contact Us</h3>
          <p>
            Email:{" "}
            <a
              href="mailto:info@ieltspro.com"
              className="hover:text-indigo-300 transition"
            >
              info@ieltspro.com
            </a>
          </p>
          <p>
            Phone:{" "}
            <a
              href="tel:+911234567890"
              className="hover:text-indigo-300 transition"
            >
              +91 123 456 7890
            </a>
          </p>
          <p>Address: 123 IELTS Street, City, India</p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Follow Us</h3>
          <div className="flex justify-center md:justify-start space-x-4">
            {socialIcons.map((social, index) => (
              <motion.a
                key={index}
                href={social.link}
                className="text-white"
                whileHover={{ scale: 1.2, color: "#c7d2fe" }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center text-gray-200 mt-12 text-sm">
        &copy; {new Date().getFullYear()} IELTSPro. All rights reserved.
      </div>
    </footer>
  );
}

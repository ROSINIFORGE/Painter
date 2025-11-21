import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import { motion } from "framer-motion";
import hero2 from "../assets/heropage.jpg";

export default function Contact() {
  return (
    <section
      className="relative pt-32 pb-24 bg-cover bg-center"
      style={{ backgroundImage: `url(${hero2})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-white">
        {/* 🏷️ Title */}
        <motion.h2
          className="text-5xl font-bold mb-4 font-playfair drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Get in Touch With Us
        </motion.h2>
        <motion.p
          className="text-gray-200 mb-16 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Have a question or need a custom quote? We’d love to hear from you!
          Fill out the form below or reach us through our contact details.
        </motion.p>

        {/* 🧭 Contact Info Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          {[
            {
              icon: <MapPin size={40} />,
              color: "text-orange-400",
              title: "Our Address",
              desc: "123 Color Street, Paint City, Bangalore, India - 560001",
            },
            {
              icon: <Phone size={40} />,
              color: "text-blue-400",
              title: "Call Us",
              desc: "+91 98765 43210\n+91 91234 56789",
            },
            {
              icon: <Mail size={40} />,
              color: "text-green-400",
              title: "Email Us",
              desc: "support@paintstudio.com\ninfo@paintstudio.com",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="backdrop-blur-md bg-white/10 border border-white/20 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className={`flex justify-center mb-4 ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-2 text-white">
                {item.title}
              </h3>
              <p className="whitespace-pre-line text-gray-200 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* 📝 Contact Form Section */}
        <motion.div
          className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center bg-white/10 backdrop-blur-md p-10 rounded-2xl border border-white/20 shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Left image or illustration */}
          <motion.img
            src="https://images.unsplash.com/photo-1562259949-e8e7689d7822?auto=format&fit=crop&w=700&q=80"
            alt="Painter"
            className="rounded-xl shadow-lg hidden md:block object-cover h-[400px] w-full"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5 }}
          />

          {/* Right form */}
          <form className="space-y-5 text-left">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-white/20 text-white placeholder-gray-300 border border-white/30 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="bg-white/20 text-white placeholder-gray-300 border border-white/30 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="bg-white/20 text-white placeholder-gray-300 border border-white/30 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <textarea
              rows="5"
              placeholder="Message"
              className="bg-white/20 text-white placeholder-gray-300 border border-white/30 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400"
            ></textarea>
            <button
              type="submit"
              className="bg-orange-500 text-white font-semibold px-8 py-3 rounded-md hover:bg-orange-600 transition transform hover:scale-105 shadow-lg"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        {/* 🌍 Google Map */}
        <motion.div
          className="rounded-2xl overflow-hidden shadow-2xl mt-20 border border-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.4323587951197!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670e56e0b33%3A0x6f51d23da0b1e33b!2sBangalore%2C%20India!5e0!3m2!1sen!2sin!4v1679494974908!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </motion.div>

        {/* 🌐 Social Links */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-8 text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <a
            href="#"
            className="flex items-center gap-2 hover:text-blue-400 transition text-lg"
          >
            <Facebook size={24} /> Facebook
          </a>
          <a
            href="#"
            className="flex items-center gap-2 hover:text-pink-500 transition text-lg"
          >
            <Instagram size={24} /> Instagram
          </a>
          <a
            href="#"
            className="flex items-center gap-2 hover:text-blue-500 transition text-lg"
          >
            <Linkedin size={24} /> LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}

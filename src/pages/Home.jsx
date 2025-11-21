import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import img1 from "../assets/image1.jpg";
import img2 from "../assets/image2.jpg";
import img3 from "../assets/image3.jpg";
import hero from "../assets/hero.jpg";
import main from "../assets/main.jpg";
// ========== Project Images ==========
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";
import project4 from "../assets/project4.jpg";
import project5 from "../assets/project5.jpg";
import project6 from "../assets/project6.jpg";

export default function Home() {
  return (
    <div className="text-gray-800 overflow-hidden">
      {/* HERO SECTION */}
      <section
        className="relative h-[90vh] flex flex-col justify-center bg-fixed items-center text-center bg-cover bg-center"
        style={{ backgroundImage: `url(${hero})` }}
       
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <motion.div
          className="relative z-10 px-6 text-white"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
          >
            Bring Life & Color To Your Space
          </motion.h1>

          <motion.p
            className="text-lg max-w-2xl mx-auto mb-8 leading-relaxed text-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            We deliver professional painting services for homes, offices, and
            commercial spaces — combining creativity, precision, and quality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Link
              to="/services"
              className="bg-orange-500 text-white px-8 py-3 rounded-md font-semibold hover:bg-orange-600 shadow-md transition"
            >
              Explore Our Services
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.img
          src={main}
          alt="Painter"
          className="rounded-lg shadow-2xl"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            About Our Painting Studio
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We are a passionate team of professional painters who believe color
            has the power to transform your environment. From interior detailing
            to exterior finishing, we handle it all.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Our goal is to exceed your expectations by delivering durable,
            high-quality, and visually stunning results — every time.
          </p>
          <Link
            to="/about"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition"
          >
            Learn More
          </Link>
        </motion.div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-gradient-to-b from-gray-100 to-white text-center">
        <motion.h2
          className="text-4xl font-bold mb-12 text-gray-900"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Why Choose Us
        </motion.h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          {[
            {
              title: "Skilled Professionals",
              desc: "Our team is highly trained and experienced to ensure flawless results.",
              img: img1,   },
            {
              title: "Quality Materials",
              desc: "We use premium paints and tools to guarantee long-lasting beauty.",
              img: img2,        },
            {
              title: "Affordable Pricing",
              desc: "Get exceptional service that fits your budget perfectly.",
              img: img3,          },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-20 bg-gray-50 text-center">
        <motion.h2
          className="text-4xl font-bold mb-12 text-gray-900"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our Latest Projects
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
          {[project1, project2, project3, project4, project5, project6].map(
            (img, i) => (
              <motion.div
                key={i}
                className="overflow-hidden rounded-lg shadow-md hover:shadow-xl"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.img
                  src={img}
                  alt={`Project ${i + 1}`}
                  className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
                  whileHover={{ scale: 1.05 }}
                />
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* CTA SECTION */}
      <motion.section
        className="py-20 bg-gradient-to-r from-orange-500 to-red-500 text-center text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-4xl font-bold mb-4"
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          Ready to Get Started?
        </motion.h2>
        <p className="text-lg mb-8">
          Let us help you bring your walls to life with stunning color and design.
        </p>
        <motion.div whileHover={{ scale: 1.05 }}>
          <Link
            to="/contact"
            className="bg-white text-orange-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition"
          >
            Contact Us
          </Link>
        </motion.div>
      </motion.section>
    </div>
  );
}

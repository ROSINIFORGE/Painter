import {
  Paintbrush,
  Heart,
  Star,
  Shield,
  Users,
  Award,
  Sparkles,
} from "lucide-react";
import hero1 from "../assets/heroimg.jpg";
import about from "../assets/about1.jpg";
import mary from "../assets/mary.jpg";
import juli from "../assets/juli.jpg";
import beer from "../assets/beer.jpg";
export default function About() {
  return (
    <section className="bg-gradient-to-b from-white via-gray-50 to-gray-100 text-gray-800">
      {/* HERO SECTION */}
      <div
        className="relative h-[70vh] bg-fixed flex items-center justify-center bg-cover bg-center"
         style={{ backgroundImage: `url(${hero1})` }}
        
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-md">
            Bringing Color to Life 🎨
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
            We combine artistry and craftsmanship to transform spaces with
            passion, precision, and professionalism.
          </p>
        </div>
      </div>

      {/* EXTRA DIVIDER QUOTE */}
      <div className="bg-gradient-to-r from-indigo-50 via-blue-50 to-indigo-50 py-12 text-center">
        <Sparkles className="mx-auto text-blue-500 w-10 h-10 mb-3 " />
        <h3 className="text-2xl font-semibold text-gray-800 italic">
          “Every wall tells a story — we just give it the color it deserves.”
        </h3>
      </div>

      {/* STORY SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative group">
          <img
            src={about}
            alt="Painting Team"
            className="rounded-2xl w-full shadow-2xl transition-transform duration-700 "
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 rounded-2xl"></div>
        </div>

        <div className="fade-in">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Story</h2>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Founded with a passion for art and design, our studio has grown from
            humble beginnings into one of the region’s most trusted painting
            services. Every project we take on is guided by creativity, quality,
            and a personal touch.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Our team of skilled professionals uses the best tools and
            eco-friendly materials to deliver results that last. We don’t just
            paint walls — we transform environments into spaces that inspire and
            uplift.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
              Learn More
            </button>
            <button className="px-6 py-3 border-2 border-blue-500 text-blue-600 rounded-xl hover:bg-blue-500 hover:text-white transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* MISSION / VISION SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        <div className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
          <p className="text-gray-600 leading-relaxed">
            To create spaces that reflect our clients’ personalities and dreams,
            using color, texture, and technique to evoke emotion and enhance
            everyday living.
          </p>
        </div>

        <div className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
          <p className="text-gray-600 leading-relaxed">
            To be recognized as a leading painting studio that blends creativity
            with craftsmanship, inspiring communities through color and design.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US SECTION */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-20">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We go beyond painting — we bring professionalism, creativity, and
            heart into every project we undertake.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
          {[
            {
              icon: <Paintbrush className="w-10 h-10 text-blue-600" />,
              title: "Expert Artists",
              text: "Our team consists of skilled painters with years of hands-on experience.",
            },
            {
              icon: <Shield className="w-10 h-10 text-blue-600" />,
              title: "Quality & Safety",
              text: "We use premium paints, safe materials, and eco-friendly processes.",
            },
            {
              icon: <Heart className="w-10 h-10 text-blue-600" />,
              title: "Passion for Perfection",
              text: "Every stroke reflects our love for art and attention to detail.",
            },
            {
              icon: <Users className="w-10 h-10 text-blue-600" />,
              title: "Friendly Team",
              text: "We build long-lasting relationships through trust and service.",
            },
            {
              icon: <Award className="w-10 h-10 text-blue-600" />,
              title: "Award Winning Service",
              text: "Recognized for excellence and reliability in painting craftsmanship.",
            },
            {
              icon: <Star className="w-10 h-10 text-blue-600" />,
              title: "Guaranteed Satisfaction",
              text: "We ensure every client is delighted with the final masterpiece.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all text-center"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h4 className="text-xl font-semibold mb-2 text-gray-900">
                {item.title}
              </h4>
              <p className="text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TEAM SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Meet Our Team
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              name: "Aarav Kumar",
              role: "Lead Artist",
              img: mary,
            },
            {
              name: "Meera Sharma",
              role: "Creative Director",
              img: juli,
            },
            {
              name: "Ravi Patel",
              role: "Color Specialist",
              img: beer,
            },
          ].map((member, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform hover:-translate-y-2 overflow-hidden"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-72 object-cover"
              />
              <div className="p-6 text-center">
                <h4 className="text-xl font-semibold text-gray-900">
                  {member.name}
                </h4>
                <p className="text-blue-600 font-medium">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 py-16 text-white text-center">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "10+", label: "Years Experience" },
            { value: "500+", label: "Projects Completed" },
            { value: "100%", label: "Client Satisfaction" },
            { value: "15+", label: "Awards Won" },
          ].map((stat, idx) => (
            <div key={idx}>
              <h3 className="text-4xl font-bold mb-2">{stat.value}</h3>
              <p className="text-gray-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

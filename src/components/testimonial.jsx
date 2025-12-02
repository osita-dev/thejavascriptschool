import { useTheme } from "../context/themeContext";
import { FaQuoteLeft } from "react-icons/fa";

export default function Testimonials() {
  const { theme } = useTheme();

  const testimonials = [
    {
      name: "Jane Doe",
      role: "Frontend Developer",
      text: "Osita taught me JavaScript in a way that finally made sense. I feel confident building real projects now!",
    },
    {
      name: "John Smith",
      role: "Junior Developer",
      text: "The mentorship and guidance I got transformed my learning experience. Highly recommend!",
    },
    {
      name: "Mary Johnson",
      role: "Fullstack Enthusiast",
      text: "I finally understand the roadmap. Every step is clear and practical — amazing platform!",
    },
  ];

  return (
    <section
      className={`max-w-full mx-auto px-4 py-12 transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="mb-8 text-center">
        <h3 className="text-lg font-semibold uppercase tracking-wider">Testimonials</h3>
        <div className="mt-2 w-28 h-2 mx-auto bg-yellow-400 rounded-full" />
        <p className="mt-4 max-w-3xl mx-auto text-sm md:text-base text-gray-600 dark:text-gray-300">
          What our students say — real experiences that show you this works.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="flex overflow-x-auto gap-6 py-4 px-2">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className={`flex-none w-72 p-6 rounded-xl shadow-md hover:shadow-lg transition ${
              theme === "dark" ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div className="flex items-start gap-3 mb-4">
              <FaQuoteLeft className="text-yellow-400 text-2xl mt-1" />
              <p className="text-sm text-gray-600 dark:text-gray-300">{t.text}</p>
            </div>
            <div className="mt-4">
              <h4 className="text-md font-semibold">{t.name}</h4>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

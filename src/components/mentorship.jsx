import { useTheme } from "../context/themeContext";
import { FaChalkboardTeacher, FaWhatsapp } from "react-icons/fa";

export default function MentorshipSection() {
  const { theme } = useTheme();

  const mentorshipPlans = [
    {
      title: "Beginner Foundation",
      description: "Start strong with guided lessons and hands-on exercises.",
    },
    {
      title: "Build Your First Project",
      description: "Bring your ideas to life with real project mentorship.",
    },
    {
      title: "Full-Stack Mentorship",
      description: "Get full-stack guidance from a seasoned developer.",
      highlight: true, // Featured / Most popular plan
    },
    {
      title: "Weekly Q&A Calls",
      description: "Weekly sessions to clear doubts live.",
    },
  ];

  const handleClick = () => {
    // Open WhatsApp chat
    window.open("https://wa.me/07016361120?text=Hi%20Osita,%20I%20want%20to%20learn%20more%20about%20your%20mentorship%20plans!", "_blank");
  };

  return (
    <section
      className={`max-w-6xl mx-auto px-6 py-16 rounded-lg ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gradient-to-r from-yellow-100 to-yellow-50 text-gray-900"
      }`}
    >
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
          <FaChalkboardTeacher className="text-yellow-500 text-3xl" />
          Direct Mentorship
        </h2>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-gray-700 dark:text-gray-300">
          Get personal guidance when you're stuck. Choose a plan and get direct help from a real developer.
        </p>
      </div>

      {/* Mentorship Plans */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {mentorshipPlans.map((plan, idx) => (
          <div
            key={idx}
            onClick={handleClick}
            className={`cursor-pointer flex flex-col justify-between p-6 rounded-xl shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl ${
              plan.highlight
                ? "bg-gradient-to-tr from-yellow-400 to-yellow-500 text-white border-2 border-yellow-600"
                : theme === "dark"
                ? "bg-gray-800 text-white"
                : "bg-white text-gray-900"
            }`}
          >
            <h3 className="text-xl font-semibold mb-2">
              {plan.title}
              {plan.highlight && (
                <span className="ml-2 text-sm font-medium px-2 py-1 bg-white/30 rounded-full">
                  Most Popular
                </span>
              )}
            </h3>
            <p className="text-white-700 dark:text-white-300 flex-1">{plan.description}</p>
            <button
              className={`mt-4 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md font-semibold transition ${
                plan.highlight
                  ? "bg-white text-yellow-600 hover:bg-white/90"
                  : "bg-yellow-500 text-black hover:bg-yellow-500"
              }`}
            >
              <FaWhatsapp />
              Contact Me
            </button>
          </div>
        ))}
      </div>

      {/* Optional Microcopy */}
      <p className="text-center mt-8 text-sm text-gray-500 dark:text-gray-400">
        Limited spots available — only for serious learners.
      </p>

       {/* optional stats / extra area */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-transparent text-center">
          <div className="text-2xl font-bold">120+</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Projects Delivered</div>
        </div>
        <div className="p-4 bg-transparent text-center">
          <div className="text-2xl font-bold">10k+</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Students Trained</div>
        </div>
        <div className="p-4 bg-transparent text-center">
          <div className="text-2xl font-bold">98%</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Satisfaction Score</div>
        </div>
      </div>
    </section>
  );
}

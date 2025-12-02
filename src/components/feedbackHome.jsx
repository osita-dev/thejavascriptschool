import { useTheme } from "../context/themeContext";
import { FaPhone } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { TfiEmail } from "react-icons/tfi";

export default function FeedBackHome() {
  const { theme } = useTheme();

  return (
    <section
      className={`max-w-6xl mx-auto px-4 py-12 transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold uppercase tracking-wider">Get in touch</h3>
        <div className="mt-2 w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-2 bg-yellow-400 w-28 rounded-full" />
        </div>
      </div>

      {/* Intro + Contacts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-4">
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-3xl">
            We’d love to hear from you! Whether you have questions, feedback, or need help with your learning journey, TheJavaScriptSchool support team is here to guide you. Reach out and we’ll get back to you as soon as possible.
          </p>
        </div>

        <div className="space-y-4">
          {/* Location */}
          <div
            className={`flex items-start gap-4 p-4 rounded-lg transition shadow-sm ${
              theme === "dark" ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-yellow-50 text-yellow-600">
              <IoLocationOutline className="text-2xl" />
            </div>
            <div>
              <h4 className="text-sm font-semibold">Our Location</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">Lagos, Nigeria</p>
            </div>
          </div>

          {/* Phone */}
          <div
            className={`flex items-start gap-4 p-4 rounded-lg transition shadow-sm ${
              theme === "dark" ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-green-50 text-green-600">
              <FaPhone className="text-2xl" />
            </div>
            <div>
              <h4 className="text-sm font-semibold">Phone</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">+234 701 636 1129</p>
            </div>
          </div>

          {/* Email */}
          <div
            className={`flex items-start gap-4 p-4 rounded-lg transition shadow-sm ${
              theme === "dark" ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <TfiEmail className="text-2xl" />
            </div>
            <div>
              <h4 className="text-sm font-semibold">Email</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">contact@thejavascriptschool.com</p>
            </div>
          </div>
        </div>
      </div>

     
    </section>
  );
}

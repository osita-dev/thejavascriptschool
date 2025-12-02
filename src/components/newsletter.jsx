import { useState } from "react";
import { useTheme } from "../context/themeContext";

export default function EmailCapture() {
  const { theme } = useTheme();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to your email service (Mailchimp, ConvertKit, etc.)
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      className={`max-w-4xl mx-auto px-6 py-12 rounded-xl text-center transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-800 text-gray-100" : "bg-yellow-50 text-gray-900"
      }`}
    >
      <h3 className="text-2xl md:text-3xl font-bold mb-4">
        Join the newsletter
      </h3>
      <p className="text-sm md:text-base mb-6 text-gray-700 dark:text-gray-300 max-w-lg mx-auto">
        Get updates, new lessons, and project ideas straight to your inbox.
      </p>

      {!submitted ? (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto"
        >
          <input
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full sm:flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:bg-gray-700 dark:text-white"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg shadow-md hover:bg-yellow-500 transition"
          >
            Subscribe
          </button>
        </form>
      ) : (
        <p className="text-green-500 font-medium mt-4">Thanks for subscribing! 🔥</p>
      )}
    </section>
  );
}

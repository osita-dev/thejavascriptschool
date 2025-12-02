import { useTheme } from "../context/themeContext";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SendFeedBack() {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [charCount, setCharCount] = useState(0);
  const MAX_CHARS = 200;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name" && value.length > 20) {
      toast.warning("Name should not exceed 20 characters");
      return;
    }

    if (name === "message") {
      if (value.length > MAX_CHARS) {
        toast.warning(`Message should not exceed ${MAX_CHARS} characters`);
        return;
      }
      setCharCount(value.length);
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://siitecch.onrender.com/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to send feedback");

      toast.success("Feedback sent successfully!");
      setFormData({ name: "", email: "", message: "" });
      setCharCount(0);
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={`max-w-4xl mx-auto px-4 py-12 ${theme === "dark" ? "text-gray-200" : "text-gray-800"}`}>
      {/* Section Header */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">Send Us Feedback</h3>
        <div className="w-24 h-1 bg-yellow-500 mx-auto rounded"></div>
      </div>

      {/* Feedback Form */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Info Panel */}
        <div className="flex flex-col justify-center p-4">
          <p className="text-lg font-medium">
            We Value Your Feedback. Help Us Improve!
          </p>
        </div>

        {/* Form Panel */}
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4 p-4 bg-gray-50 dark:bg-gray-800 rounded shadow">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:bg-gray-700 dark:text-gray-200"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:bg-gray-700 dark:text-gray-200"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:bg-gray-700 dark:text-gray-200"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <p className="text-sm text-gray-500">{charCount}/{MAX_CHARS} characters remaining</p>
          <button
            type="submit"
            disabled={loading}
            className={`px-4 py-2 rounded bg-yellow-500 text-white font-semibold hover:bg-yellow-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}

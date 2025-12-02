import { Link } from "react-router-dom";
import Card from "../components/card";
import { useTheme } from "../context/themeContext";

export default function Question() {
  const { theme } = useTheme();

  return (
    <section className={`max-w-5xl mx-auto px-4 py-12 ${theme === "dark" ? "text-gray-200" : "text-gray-800"}`}>
      {/* Section Header */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">Have a question? Check out the FAQ</h3>
        <div className="w-24 h-1 bg-blue-500 mx-auto rounded"></div>
      </div>

      {/* Question Cards */}
      <div className="space-y-6">
        <Card title="What is TheJavaScriptSchool?">
          <p>
            TheJavaScriptSchool is an online learning platform designed to help beginners master full-stack development using JavaScript. 
            It provides a structured pathway to learn HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MySQL all in one place. 
            The platform simplifies the learning experience and makes coding accessible to everyone.
          </p>
        </Card>

        <Card title="Is TheJavaScriptSchool free?">
          <p>
            Yes, TheJavaScriptSchool provides free access to most of its content. We may offer exclusive, advanced features or courses in the future for a small fee, 
            but our core mission is to make learning affordable and accessible to everyone.
          </p>
        </Card>

        <Card title="What is the best way to use TheJavaScriptSchool?">
          <p>To get the most out of TheJavaScriptSchool:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Start with beginner-friendly courses like HTML, CSS, and JavaScript.</li>
            <li>Follow the recommended learning path for full-stack development.</li>
            <li>Practice with the real-world coding examples and projects provided.</li>
            <li>Watch video tutorials for additional clarity.</li>
          </ul>
        </Card>

        <Card title="How do I contact TheJavaScriptSchool for support?">
          <p>You can reach out through:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Email: support@thejavascriptschool.com</li>
            <li>Use the Contact Us page on our website for any questions or assistance.</li>
          </ul>
        </Card>
      </div>

      {/* See more link */}
      <div className="text-center mt-6">
        <Link 
          to="/faq" 
          className="text-blue-500 hover:text-blue-700 font-semibold transition-colors duration-200"
        >
          See more...
        </Link>
      </div>
    </section>
  );
}

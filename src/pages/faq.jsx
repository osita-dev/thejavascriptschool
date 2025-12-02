import Header from "../components/header";
import { useTheme } from "../context/themeContext";
import Card from "../components/card";
import Footer from "../components/footer";

export default function Faq() {
  const { theme } = useTheme();

  return (
    <>
      <Header />

      <section className={`max-w-5xl mx-auto px-4 py-12 ${theme === "dark" ? "text-gray-200" : "text-gray-800"}`}>
        {/* Introduction */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">FAQ (Frequently Asked Questions)</h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded"></div>
          <p className="mt-2 text-gray-500">Everything you need to know about TheJavaScriptSchool</p>
        </div>

        {/* FAQ Cards */}
        <div className="space-y-6">
          <Card title="What is TheJavaScriptSchool?">
            <p>
              TheJavaScriptSchool is an online learning platform designed to help beginners master full-stack development using JavaScript. 
              It provides a structured pathway to learn HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MySQL all in one place. 
              The platform aims to simplify the learning experience and make coding accessible to everyone.
            </p>
          </Card>

          <Card title="Who is TheJavaScriptSchool for?">
            <p>
              TheJavaScriptSchool is for absolute beginners who want to start their coding journey with JavaScript as their core language. 
              It’s also ideal for anyone looking to transition into full-stack development or learn at their own pace with simple, step-by-step guidance.
            </p>
          </Card>

          <Card title="What can I learn on TheJavaScriptSchool?">
            <p>On TheJavaScriptSchool, you can learn:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>HTML, CSS, and JavaScript (the foundation of web development).</li>
              <li>Frontend development with React.js.</li>
              <li>Backend development using Node.js and Express.js.</li>
              <li>Database management with MySQL.</li>
              <li>Advanced topics like Web3, blockchain, and cryptocurrency (coming soon).</li>
            </ul>
          </Card>

          <Card title="How is TheJavaScriptSchool different from other platforms?">
            <p>TheJavaScriptSchool focuses on a single, streamlined path for beginners who love JavaScript. Unlike other platforms, we:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Avoid scattered information by covering all tools in one place.</li>
              <li>Use beginner-friendly language to ensure clarity.</li>
              <li>Provide a mix of text-based tutorials, video explanations, and real-world examples.</li>
              <li>Offer unique features like offline access and step-by-step coding projects.</li>
            </ul>
          </Card>

          <Card title="Is TheJavaScriptSchool free?">
            <p>
              Yes, TheJavaScriptSchool provides free access to most of its content. We may offer exclusive, advanced features or courses in the future for a small fee, 
              but our core mission is to make learning affordable and accessible to everyone.
            </p>
          </Card>

          <Card title="What if I’m completely new to coding?">
            <p>
              TheJavaScriptSchool is perfect for you! We start from the basics, assuming no prior knowledge. Every topic is broken down into simple steps, 
              with explanations, examples, and videos to help you follow along easily.
            </p>
          </Card>

          <Card title="How do I create an account on TheJavaScriptSchool?">
            <p>To create an account:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Click on the Sign Up button on the homepage.</li>
              <li>Enter your name, email address, and password.</li>
              <li>Alternatively, you can sign up using your Google account for quick access.</li>
            </ul>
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

          <Card title="Can I access TheJavaScriptSchool offline?">
            <p>
              Yes, TheJavaScriptSchool provides offline access through PWA (Progressive Web App) features. You’ll be able to download content for offline learning.
            </p>
          </Card>

          <Card title="Does TheJavaScriptSchool support multiple languages?">
            <p>
              Multilingual support is in development. Soon, you’ll be able to use a language switcher to learn in your preferred language, such as Igbo, Yoruba, Hausa, and more.
            </p>
          </Card>

          <Card title="Can I contribute to TheJavaScriptSchool?">
            <p>
              Absolutely! We welcome contributors who share our passion for teaching. If you have suggestions, tutorials, or resources you’d like to share, 
              feel free to contact us through our Support page.
            </p>
          </Card>

          <Card title="Do I need to subscribe to the YouTube channel to access content?">
            <p>
              No, subscribing to our YouTube channel is not mandatory. However, subscribing allows you to access exclusive tutorials, tips, and in-depth video explanations.
            </p>
          </Card>

          <Card title="How do I contact TheJavaScriptSchool for support?">
            <p>You can reach out through:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Email: support@thejavascriptschool.com</li>
              <li>Use the Contact Us page on our website for assistance.</li>
            </ul>
          </Card>

          <Card title="Can I use TheJavaScriptSchool on my mobile device?">
            <p>
              Yes, TheJavaScriptSchool is fully responsive and works smoothly on mobile devices. A dedicated mobile app is also in development.
            </p>
          </Card>

          <Card title="Will I receive a certificate after completing courses?">
            <p>
              Yes! Upon completing certain courses or projects, you’ll receive a certificate of completion to showcase your skills.
            </p>
          </Card>

          <Card title="What are the future plans for TheJavaScriptSchool?">
            <p>We’re constantly improving TheJavaScriptSchool. Upcoming features include:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Advanced topics like machine learning and blockchain.</li>
              <li>Community forums for learners to connect and share knowledge.</li>
              <li>Interactive quizzes and coding challenges.</li>
            </ul>
          </Card>
        </div>
      </section>

      <Footer />
    </>
  );
}

// RoadmapSection.jsx
import { Link } from "react-router-dom";
import {
  
  SiGooglechrome,
  SiHtml5,
  SiCss3,
  SiGit,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiDatabricks,
  SiMongodb,
  SiMysql,
  SiMongoose,
  SiP5Dotjs,
} from "react-icons/si";
import { FaGlobeAfrica } from "react-icons/fa";
import { useTheme } from "../context/themeContext";

export default function RoadmapSection() {
  const { theme } = useTheme();

  return (
    <section
      className={`w-full py-20 ${
        theme === "dark" ? "bg-[#0d0d0d] text-white" : "bg-white text-gray-900"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-20">

        {/* Title */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Your Learning Path
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Everything you need to become a full-stack developer — in the exact
            order that makes sense.
          </p>
        </div>

        {/* ===== TOOLS ===== */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Tools</h3>

          <div className="flex flex-wrap gap-4">
            <RoadmapButton
              to="/language/vscode"
              icon={<SiP5Dotjs/>}
              label="VS Code"
              color="vs"
            />
            <RoadmapButton
              to="/language/browser"
              icon={<SiGooglechrome />}
              label="Browser"
            />
          </div>
        </div>

        {/* ===== FRONTEND ===== */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Frontend</h3>

          <div className="flex flex-wrap gap-4">
            <RoadmapButton
              to="/language/overview"
              icon={<FaGlobeAfrica />}
              label="Overview"
            />
            <RoadmapButton
              to="/language/html"
              icon={<SiHtml5 />}
              label="HTML"
            />
            <RoadmapButton
              to="/language/css"
              icon={<SiCss3 />}
              label="CSS"
            />
            <RoadmapButton
              to="/language/git"
              icon={<SiGit />}
              label="Git & GitHub"
            />
            <RoadmapButton
              to="/language/javascript"
              icon={<SiJavascript />}
              label="JavaScript"
            />
            <RoadmapButton
              to="/language/react"
              icon={<SiReact />}
              label="ReactJS"
            />
          </div>
        </div>

        {/* ===== BACKEND ===== */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Backend</h3>

          <div className="flex flex-wrap gap-4">
            <RoadmapButton
              to="/language/node"
              icon={<SiNodedotjs />}
              label="NodeJS"
            />
            <RoadmapButton
              to="/language/express"
              icon={<SiExpress />}
              label="ExpressJS"
            />
            <RoadmapButton
              to="/language/sql"
              icon={<SiDatabricks />}
              label="SQL"
            />
            <RoadmapButton
              to="/language/mysqldb"
              icon={<SiMysql />}
              label="MySQL DB"
            />
            <RoadmapButton
              to="/language/mongoose"
              icon={<SiMongoose />}
              label="Mongoose"
            />
            <RoadmapButton
              to="/language/mongodb"
              icon={<SiMongodb />}
              label="MongoDB"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------
   Reusable Button Component
---------------------- */
function RoadmapButton({ to, icon, label }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md hover:bg-gray-50 dark:hover:bg-[#222] transition font-medium"
    >
      <span className="text-xl">{icon}</span>
      {label}
    </Link>
  );
}

import React, { useState } from "react";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";
import { useTheme } from "../context/themeContext";

export default function Card({ title, children }) {
    const { theme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);

    const containerBase =
      "w-full rounded-lg transition-all overflow-hidden";

    const lightStyles =
      "border border-gray-200 bg-white text-gray-900";
    const darkStyles =
      "border border-gray-700 bg-gray-800 text-gray-100";

    return (
        <section
          className={`${containerBase} ${theme === "dark" ? darkStyles : lightStyles}`}
        >
            <div
              onClick={() => setIsOpen(!isOpen)}
              className={`flex items-center justify-between p-3 cursor-pointer select-none
                ${theme === "dark" ? "bg-gray-700" : "bg-gray-50"}`}
            >
                <h3 className="text-sm font-bold">{title}</h3>

                <button
                  aria-label={isOpen ? "Collapse" : "Expand"}
                  className={`flex items-center justify-center h-10 w-10 rounded-full transition
                    ${theme === "dark" ? "bg-gray-600 text-gray-100" : "bg-gray-100 text-gray-700"}`}
                >
                    {isOpen ? <FaChevronDown /> : <FaChevronRight />}
                </button>
            </div>

            {isOpen && (
                <div className={`p-4 text-sm ${theme === "dark" ? "bg-gray-800" : "bg-gray-50"}`}>
                    {children}
                </div>
            )}
        </section>
    );
}

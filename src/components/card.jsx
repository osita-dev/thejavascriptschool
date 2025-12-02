import React, { useState, lazy, Suspense } from "react";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";
import { useTheme } from "../context/themeContext";

const Youtube = lazy(() => import("../components/youTube"));

export default function Card({ title, children, youtubeUrl }) {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    <section
      className={`w-full p-2 rounded-lg border transition-all 
        ${theme} 
        border-[var(--footerbg)] bg-[var(--white)]`}
    >
      <div
        className="flex items-center justify-between p-2 bg-[var(--bgdark1)] rounded-md cursor-pointer"
        onClick={toggleDropdown}
      >
        <h3 className="text-sm font-bold">{title}</h3>

        <button
          className="flex items-center justify-center h-10 w-10 rounded-full 
          bg-[var(--footerbg)] text-[var(--bgdark)] transition-all"
        >
          {isOpen ? <FaChevronDown /> : <FaChevronRight />}
        </button>
      </div>

      {isOpen && (
        <Suspense fallback={<div>Loading...</div>}>
          <div
            className="p-3 bg-[var(--footerbg)] text-[var(--gray)] text-sm rounded-b-lg transition-all"
          >
            {children}

            {youtubeUrl && (
              <div className="mt-3">
                <Youtube url={youtubeUrl} />
              </div>
            )}
          </div>
        </Suspense>
      )}
    </section>
  );
}

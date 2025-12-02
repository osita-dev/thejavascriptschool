import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTheme } from "../context/themeContext";
import SingleHeader from "../components/singleHeader";
import Footer from "../components/footer";
import { FaArrowCircleLeft, FaCopy } from "react-icons/fa";
import DOMPurify from "dompurify";
import Card from "../components/card";
import { storeData, getData } from "../utils/indexedDB";

const PopupEditor = lazy(() => import("../components/popEditor"));

export default function SinglePage() {
  const { theme } = useTheme();
  const { slug } = useParams();
  const [language, setLanguage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const contentRef = useRef(null);
  const [activeId, setActiveId] = useState(""); // active TOC item
  const [progress, setProgress] = useState(0);

  // Fetch + cache (IndexedDB)
  useEffect(() => {
    let mounted = true;
    const fetchLanguage = async () => {
      setLoading(true);
      const cacheKey = `language-${slug}`;
      try {
        const cached = await getData(cacheKey);
        if (mounted && cached) {
          setLanguage(cached);
          setLoading(false);
          return;
        }

        const res = await fetch(`https://siitecch.onrender.com/api/languages/${slug}`);
        if (!res.ok) throw new Error("Failed to fetch language");
        const data = await res.json();
        if (mounted) setLanguage(data);
        await storeData(cacheKey, data);
      } catch (err) {
        console.error(err);
        if (mounted) setErrorMessage("Content coming soon — check back later.");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchLanguage();
    return () => { mounted = false; };
  }, [slug]);

  // Highlight code blocks after render
  useEffect(() => {
    if (!language?.categories?.length) return;
    if (!window.hljs) return;

    // small delay to ensure DOM updated
    setTimeout(() => {
      document.querySelectorAll("pre code").forEach((block) => {
        try {
          window.hljs.highlightElement(block);
        } catch (e) {
          // ignore
        }
      });
    }, 250);
  }, [language?.categories]);

  // Build list of category IDs for TOC and observe intersection for active state
  useEffect(() => {
    if (!language?.categories?.length) return;
    const observers = [];
    const options = { root: contentRef.current, rootMargin: "0px 0px -60% 0px", threshold: 0 };

    language.categories.forEach((_, i) => {
      const id = `category-${i}`;
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(id);
        });
      }, options);
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [language?.categories]);

  // Scroll progress inside content area
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const onScroll = () => {
      const scrollTop = el.scrollTop;
      const scrollHeight = el.scrollHeight - el.clientHeight;
      const pct = scrollHeight > 0 ? Math.min(100, Math.round((scrollTop / scrollHeight) * 100)) : 0;
      setProgress(pct);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, [language]);

  // Copy code helper
  const copyCode = async (text) => {
    try {
      await navigator.clipboard.writeText(text.replace(/^\s+|\s+$/g, ""));
      // If you use toast: toast.success("Copied");
      console.log("Copied code");
    } catch (e) {
      console.error("copy failed", e);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-t-4 border-yellow-400 border-r-4 border-transparent animate-spin" />
          <div className="text-sm text-gray-500 dark:text-gray-400">Loading content…</div>
        </div>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <>
        <SingleHeader />
        <main className={`min-h-[60vh] flex items-center justify-center px-4 py-12 ${theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"}`}>
          <div className="max-w-2xl text-center">
            <img src="/images/No-Data.svg" alt="No content" className="mx-auto w-48 mb-6" />
            <p className="mb-4 text-lg">{errorMessage}</p>
            <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700">
              <FaArrowCircleLeft /> Back to Home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // Ready state: modern structured page
  return (
    <>
      <SingleHeader />

      {/* Sticky minimal top bar + progress */}
      <div className={`w-full sticky top-0 z-40 transition-colors ${theme === "dark" ? "bg-gray-900/60 backdrop-blur" : "bg-white/60 backdrop-blur"}`}>
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline">
              <FaArrowCircleLeft className="text-lg" /> Back
            </Link>
            <div className="text-sm font-medium truncate">{language?.name}</div>
          </div>
          <div className="text-xs text-gray-500">{language?.categories?.length ?? 0} sections</div>
        </div>

        {/* thin progress bar */}
        <div className="h-1 bg-transparent">
          <div
            className="h-1 bg-yellow-400 transition-all"
            style={{ width: `${progress}%` }}
            aria-hidden
          />
        </div>
      </div>

      <main className={`${theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`}>
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
          {/* Left: TOC (desktop) */}
          <aside className="hidden lg:block w-60 sticky top-20 self-start">
            <nav className="bg-white/80 dark:bg-gray-800/80 border border-gray-100 dark:border-gray-800 p-3 rounded-lg shadow-sm">
              <div className="text-xs font-semibold mb-2">Contents</div>
              <ul className="space-y-1 text-sm">
                {language?.categories?.map((cat, i) => {
                  const id = `category-${i}`;
                  return (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className={`block px-2 py-1 rounded text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 ${activeId === id ? "bg-gray-100 dark:bg-gray-700 font-medium" : ""}`}
                        aria-current={activeId === id ? "true" : undefined}
                      >
                        {cat.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            {/* small meta */}
            <div className="mt-4 text-xs text-gray-500">
              <div>Last updated: <span className="font-medium text-gray-700 dark:text-gray-200">{language?.updated_at ? new Date(language.updated_at).toLocaleDateString() : "—"}</span></div>
              <div className="mt-2">Difficulty: <span className="font-medium text-gray-700 dark:text-gray-200">{language?.difficulty ?? "Beginner"}</span></div>
            </div>
          </aside>

          {/* Right: content area (scrollable) */}
          <section ref={contentRef} id="content-area" className="flex-1 overflow-auto max-h-[70vh] lg:max-h-[78vh] px-0">
            {/* Hero intro */}
            <header className="mb-6 text-center">
              <h1 className="text-3xl md:text-4xl font-light mb-3">{language?.name}</h1>
              <div className="mx-auto max-w-3xl prose prose-sm md:prose-base dark:prose-invert" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(language?.description || "") }} />
            </header>

            {/* Category cards */}
            <div className="space-y-6">
              {Array.isArray(language?.categories) && language.categories.length > 0 ? (
                language.categories.map((category, idx) => {
                  const id = `category-${idx}`;
                  return (
                    <article id={id} key={category.id ?? id} className="scroll-mt-20">
                      <Card title={category.name} youtubeUrl={category.video_link}>
                        <div className="space-y-4">
                          {/* Category content */}
                          {category.content && (
                            <div className="prose prose-sm md:prose-base dark:prose-invert" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(category.content) }} />
                          )}

                          {/* Examples */}
                          {Array.isArray(category.examples) && category.examples.length > 0 && (
                            <div className="space-y-6">
                              {category.examples.map((ex, exIdx) => (
                                <div key={exIdx} className="space-y-2">
                                  {ex.title && <h4 className="text-lg font-semibold" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(ex.title) }} />}

                                  {ex.code && (
                                    <div className="relative">
                                      <pre className="rounded-md overflow-auto bg-gray-100 dark:bg-gray-800 p-4">
                                        <code dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(ex.code) }} />
                                      </pre>
                                      <button
                                        onClick={() => copyCode(ex.code)}
                                        aria-label="Copy code"
                                        className="absolute right-2 top-2 inline-flex items-center gap-2 px-2 py-1 text-xs rounded bg-white/90 dark:bg-gray-700/80 hover:opacity-90 shadow"
                                      >
                                        <FaCopy className="text-sm" />
                                        <span className="hidden sm:inline">Copy</span>
                                      </button>
                                    </div>
                                  )}

                                  {ex.description && <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(ex.description) }} />}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </Card>
                    </article>
                  );
                })
              ) : (
                <div className="text-center py-8">
                  <p>No categories available for this lesson yet.</p>
                </div>
              )}
            </div>

            {/* Next steps box */}
            <div className="mt-8 p-4 rounded-lg bg-white/80 dark:bg-gray-800/80 border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-500">Next steps</div>
                  <div className="font-medium">Continue to the next lesson or view full roadmap</div>
                </div>
                <div className="flex items-center gap-3">
                  <Link to="/roadmap" className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">View Roadmap</Link>
                  <Link to="/" className="px-3 py-2 border rounded border-gray-200 dark:border-gray-700">Back Home</Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <Suspense fallback={<div className="fixed bottom-6 right-6 p-3 rounded bg-gray-200">Loading editor...</div>}>
        <PopupEditor />
      </Suspense>
    </>
  );
}

// src/components/BlogStrip.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

/**
 * BlogStrip
 * - Shows 1 featured post + a grid of 3 recent posts
 * - Replace `samplePosts` with your real API/CMS data
 * - Uses Tailwind utility classes (external CSS not required)
 */

const samplePosts = [
  {
    id: "mentorship-story-1",
    title: "How a 1:1 Mentor Helped Me Build My First Fullstack App",
    excerpt:
      "A short story about mentorship, mistakes I avoided, and the exact steps that unlocked project momentum.",
    tag: "Mentorship",
    author: "Osita",
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    readTime: "4 min",
    slug: "/blog",
    featured: true,
    image: null,
  },
  {
    id: "mini-project-todo",
    title: "Build a Todo App: Project Walkthrough",
    excerpt:
      "A compact guide: project structure, core features, and deployable steps — for beginners who want something real.",
    tag: "Project",
    author: "Osita",
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    readTime: "6 min",
    slug: "/blog/todo-app",
  },
  {
    id: "tip-quick-debug",
    title: "5 Debugging Habits Every Beginner Needs",
    excerpt:
      "Simple habits that save hours: logging, isolating, using the DOM inspector, and quick mental models.",
    tag: "Tip",
    author: "Osita",
    date: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000),
    readTime: "3 min",
    slug: "/blog/debug-habits",
  },
  {
    id: "project-weather",
    title: "Weather App — API, UI, and Tiny UX Tricks",
    excerpt:
      "Connect a weather API, show graceful loading states and make the UI feel polished with small details.",
    tag: "Project",
    author: "Osita",
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    readTime: "5 min",
    slug: "/blog/weather-app",
  },
];

function timeAgo(date) {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo`;
  return `${Math.floor(months / 12)}y`;
}

function PostCard({ post }) {
  return (
    <article
      className="flex flex-col justify-between bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition p-4"
      aria-labelledby={`post-${post.id}`}
    >
      <div>
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">
            {post.tag}
          </span>
          <span className="text-xs text-gray-400">{timeAgo(post.date)} • {post.readTime}</span>
        </div>

        <h4 id={`post-${post.id}`} className="text-base font-semibold mb-2 text-gray-900 dark:text-gray-100">
          {post.title}
        </h4>

        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-gray-500 dark:text-gray-400">
          {post.author}
        </div>

        <Link
          to={post.slug}
          className="ml-4 inline-flex items-center gap-2 text-sm font-medium text-yellow-600 hover:underline"
          aria-label={`Read ${post.title}`}
        >
          Read →
        </Link>
      </div>
    </article>
  );
}

export default function BlogStrip({ posts = samplePosts }) {
  // Featured is first post marked featured, then take next 3 non-featured as grid
  const featured = posts.find((p) => p.featured) || posts[0];
  const gridPosts = posts.filter((p) => p.id !== featured?.id).slice(0, 3);

  // Newsletter simple state (replace with your API)
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      alert("Please enter a valid email");
      return;
    }
    // TODO: wire this to your actual newsletter API
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <div>
          <h3 className="text-xl font-bold">Latest from the Blog</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl">
            Tips, mini-projects and mentorship stories — short, practical and mentor-first.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/blog"
            className="px-4 py-2 bg-transparent border border-gray-200 rounded-lg text-sm hover:shadow-sm transition"
          >
            View all posts
          </Link>

          <Link
            to="/blog"
            className="px-4 py-2 bg-yellow-400 text-black font-semibold rounded-lg text-sm shadow-sm hover:bg-yellow-500 transition"
          >
            Featured → 
          </Link>
        </div>
      </div>

      {/* Layout: Featured left, grid right (stack on small screens) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Featured (large) */}
        <div className="lg:col-span-2">
          <article className="relative bg-gradient-to-tr from-yellow-50 to-white dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 shadow-md">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="inline-flex items-center gap-3 mb-3">
                  <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">
                    {featured.tag}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-300">{timeAgo(featured.date)} • {featured.readTime}</span>
                </div>

                <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-gray-100">{featured.title}</h2>
                <p className="text-sm text-gray-700 dark:text-gray-200 max-w-2xl">
                  {featured.excerpt}
                </p>

                <div className="mt-5 flex items-center gap-3">
                  <Link
                    to={featured.slug}
                    className="px-4 py-2 bg-black text-white rounded-md font-semibold shadow-sm hover:bg-gray-900 transition"
                    aria-label={`Read featured: ${featured.title}`}
                  >
                    Read story
                  </Link>

                  <a
                    href={`https://wa.me/2347016361129?text=Hi%20Osita,%20I%20want%20to%20talk%20about%20mentorship%20for%20${encodeURIComponent(featured.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-gray-200 rounded-md text-sm hover:shadow-sm transition"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* optional thumbnail / badge area */}
              <div className="hidden md:flex md:items-center md:justify-center">
                <div className="w-40 h-40 rounded-lg bg-yellow-100 flex items-center justify-center text-yellow-700 font-semibold">
                  Featured
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Small grid cards */}
        <div className="grid grid-cols-1 gap-4">
          {gridPosts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}

          {/* Newsletter CTA inside the grid for conversion */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm flex flex-col gap-3">
            <div>
              <h4 className="text-lg font-semibold">Join the newsletter</h4>
              <p className="text-sm text-gray-500 dark:text-gray-300">
                Get project ideas, quick tips and mentorship updates.
              </p>
            </div>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="mt-2 flex gap-2">
                <input
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-md bg-transparent text-sm outline-none"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email"
                />
                <button className="px-3 py-2 bg-yellow-400 text-black rounded-md font-medium">Join</button>
              </form>
            ) : (
              <div className="text-sm text-green-600">Thanks — you’re on the list!</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

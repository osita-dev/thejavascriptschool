import React, { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import { useParams, Link } from "react-router-dom";
import { useTheme } from "../context/themeContext";
import { useAuth } from "../context/authContext";
import { toast } from "react-toastify";
import { FaHeart, FaShareAlt } from "react-icons/fa";

export default function SingleBlogPost() {
  const { slug } = useParams();
  const { theme } = useTheme();
  const { user, token } = useAuth(); // adjust to your auth shape; token optional
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // like state for optimistic UI
  const [liked, setLiked] = useState(false);
  const [loveCount, setLoveCount] = useState(0);
  const [mutating, setMutating] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/posts/${encodeURIComponent(slug)}`, {
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to load post");
        const json = await res.json();
        if (!mounted) return;
        setPost(json.post);
        setLoveCount(json.post.loveCount ?? 0);
        setLiked(Boolean(json.likedByMe));
      } catch (err) {
        console.error(err);
        toast.error("Could not load post.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, [slug]);

  // Optimistic like toggle
  async function toggleLove() {
    if (mutating) return;
    // require auth? if you want to force login, handle here:
    if (!user) {
      toast.info("Sign in to save your reaction.");
      return;
    }

    const prevLiked = liked;
    const prevCount = loveCount;

    // optimistic UI update
    setLiked(!prevLiked);
    setLoveCount(prevLiked ? Math.max(0, prevCount - 1) : prevCount + 1);
    setMutating(true);

    // call server
    try {
      const endpoint = `/api/posts/${encodeURIComponent(slug)}/like`;
      const method = prevLiked ? "DELETE" : "POST"; // if already liked -> remove
      const res = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
      });
      if (!res.ok) {
        // try to parse error message
        const errText = await res.text().catch(() => "Server error");
        throw new Error(errText || "Like failed");
      }
      const data = await res.json().catch(() => null);
      // update from server authoritative count (if returned)
      if (data && typeof data.loveCount === "number") {
        setLoveCount(data.loveCount);
      }
      if (data && typeof data.likedByMe === "boolean") {
        setLiked(data.likedByMe);
      }
    } catch (err) {
      console.error(err);
      // revert optimistic update
      setLiked(prevLiked);
      setLoveCount(prevCount);
      toast.error("Could not update reaction. Try again.");
    } finally {
      setMutating(false);
    }
  }

  // share handler with fallback
  async function handleShare() {
    const shareUrl = window.location.href;
    const title = post?.title || "TheJavaScriptSchool";
    if (navigator.share) {
      try {
        await navigator.share({ title, url: shareUrl });
      } catch (err) {
        // user cancelled or error
      }
      return;
    }
    // fallback: copy URL
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Link copied to clipboard");
    } catch (err) {
      toast.error("Could not copy link");
    }
  }

  if (loading) {
    return (
      <div className="loadertotal">
        <div className="loadtotal" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <p className="text-gray-600">Post not found.</p>
        <Link to="/" className="mt-4 inline-block text-yellow-600">Back home</Link>
      </div>
    );
  }

  return (
    <main className={`max-w-4xl mx-auto px-4 py-8 ${theme === "dark" ? "text-gray-100" : "text-gray-800"}`}>
      <article className="prose prose-lg dark:prose-invert max-w-none">
        <header className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span>{post.author}</span>
            <span>•</span>
            <time dateTime={post.date}>{new Date(post.date).toLocaleDateString()}</time>
            <span>•</span>
            <span>{loveCount} ❤️</span>
          </div>
        </header>

        <div
          className="post-content mb-8"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.contentHtml) }}
        />

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLove}
            disabled={mutating}
            aria-pressed={liked}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-md font-medium transition shadow-sm
              ${liked ? "bg-red-600 text-white" : "bg-white border border-gray-200 text-gray-800"}
              ${mutating ? "opacity-70 cursor-wait" : "hover:shadow-md"}`}
            aria-label={liked ? "Remove love" : "Show love"}
          >
            <FaHeart className="text-lg" />
            <span>{liked ? "Loved" : "Love"}</span>
            <span className="text-sm opacity-80">{loveCount}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 transition"
            aria-label="Share post"
          >
            <FaShareAlt />
            <span className="text-sm">Share</span>
          </button>

          <div className="ml-auto text-sm text-gray-500">
            <Link to="/blog" className="hover:underline">Back to blog</Link>
          </div>
        </div>
      </article>
    </main>
  );
}

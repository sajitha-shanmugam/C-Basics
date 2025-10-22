"use client";
import { useState } from 'react';

export default function LikeButton({ postId, initialCount }: { postId: string; initialCount: number }) {
  const [count, setCount] = useState(initialCount);
  const [loading, setLoading] = useState(false);

  async function toggleLike() {
    if (loading) return;
    setLoading(true);
    try {
      await fetch('/api/posts/likes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId }),
      });
      setCount((c) => (c + 1)); // naive optimistic; server toggles; keeping simple
    } finally {
      setLoading(false);
    }
  }

  return (
    <button onClick={toggleLike} disabled={loading} className="rounded border px-3 py-1 text-sm">
      ❤️ {count}
    </button>
  );
}

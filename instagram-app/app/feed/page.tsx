import { prisma } from '@/app/lib/prisma';
import { getSession } from '@/app/lib/auth';
import LikeButton from './LikeButton';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

async function getData() {
  const session = await getSession();
  if (!session) return { session: null, posts: [] as any[] };
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    include: { user: true, likes: true },
    take: 50,
  });
  return { session, posts };
}

export default async function FeedPage() {
  const { session, posts } = await getData();
  if (!session) {
    return (
      <main className="mx-auto max-w-2xl p-6">
        <div className="flex items-center justify-between py-6">
          <h1 className="text-2xl font-bold">Local Instagram</h1>
          <div className="space-x-3">
            <a className="rounded bg-blue-600 px-3 py-2 text-white" href="/auth/login">Log in</a>
            <a className="rounded border px-3 py-2" href="/auth/register">Sign up</a>
          </div>
        </div>
        <p className="text-gray-600">Sign in to view and create posts.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <header className="flex items-center justify-between py-6">
        <h1 className="text-2xl font-bold">Feed</h1>
        <form action="/api/auth/logout" method="POST">
          <button className="rounded border px-3 py-2" type="submit">Log out</button>
        </form>
      </header>

      <form className="mb-8 space-y-3" action="/api/posts" method="POST" encType="multipart/form-data">
        <input name="image" type="file" accept="image/*" required className="w-full rounded border p-2" />
        <input name="caption" placeholder="Write a caption..." className="w-full rounded border p-2" />
        <button className="rounded bg-blue-600 px-4 py-2 text-white" type="submit">Post</button>
      </form>

      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.id} className="rounded border bg-white">
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="h-8 w-8 rounded-full bg-gray-200" />
              <div>
                <p className="text-sm font-semibold">{post.user.name}</p>
                <p className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleString()}</p>
              </div>
            </div>
            <img src={post.imageUrl} alt={post.caption ?? 'post image'} className="w-full" />
            {post.caption && (
              <p className="px-4 py-3 text-sm">{post.caption}</p>
            )}
            <div className="px-4 pb-4">
              {/* Client action to avoid full reload */}
              <LikeButton postId={post.id} initialCount={post.likes.length} />
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}

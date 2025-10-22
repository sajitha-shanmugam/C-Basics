"use client";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-6 text-2xl font-bold">Log in</h1>
      <form className="space-y-4" action="/api/auth/login" method="POST">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input name="email" type="email" required className="mt-1 w-full rounded border p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input name="password" type="password" minLength={6} required className="mt-1 w-full rounded border p-2" />
        </div>
        <button className="rounded bg-blue-600 px-4 py-2 text-white" type="submit">Log in</button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        New here? <a className="underline" href="/auth/register">Create an account</a>
      </p>
    </main>
  );
}

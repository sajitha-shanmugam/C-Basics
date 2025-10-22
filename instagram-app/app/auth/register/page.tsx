"use client";
import { useState } from 'react';

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-6 text-2xl font-bold">Create your account</h1>
      {error && <p className="mb-4 text-red-600">{error}</p>}
      <form className="space-y-4" action="/api/auth/register" method="POST">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input name="name" required className="mt-1 w-full rounded border p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input name="email" type="email" required className="mt-1 w-full rounded border p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input name="password" type="password" minLength={6} required className="mt-1 w-full rounded border p-2" />
        </div>
        <button className="rounded bg-blue-600 px-4 py-2 text-white" type="submit">Sign up</button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        Already have an account? <a className="underline" href="/auth/login">Log in</a>
      </p>
    </main>
  );
}

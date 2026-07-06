
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center bg-emerald-50 p-6">
      <h1 className="text-5xl font-bold text-emerald-700">
        DataPulse Blog
      </h1>

      <p className="mt-4 text-gray-600">
        Explore what's new in life
      </p>

      <a
        href="/posts"
        className="mt-6 rounded-full bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
      >
        Explore Posts
      </a>
    </main>
  );
}


export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-br from-emerald-50 to-green-100">
      
      <h1 className="text-6xl font-extrabold text-emerald-700">
        DataPulse Blog 📊
      </h1>

      <p className="text-gray-600 mt-4">
        Explore Whats New In Life
      </p>

      <a
        href="/posts"
        className="mt-8 bg-emerald-600 text-white px-6 py-3 rounded-full hover:bg-emerald-700"
      >
        Explore Posts
      </a>
    </main>
  );
}
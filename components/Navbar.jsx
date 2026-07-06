
export default function Navbar() {
  return (
    <nav className="bg-emerald-600 text-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold">
        DataPulse Blog
      </h1>

      <div className="flex gap-4">
        <a href="/" className="hover:text-yellow-200">
          Home
        </a>

        <a href="/posts" className="hover:text-yellow-200">
          Posts
        </a>
      </div>
    </nav>
  );
}


export default function Navbar() {
    return (
      <nav className="bg-gradient-to-r from-emerald-600 to-green-700 text-white px-6 py-4 flex items-center justify-between shadow-lg">
        
        <h1 className="text-2xl font-bold">
          ⚡ DataPulse Blog
        </h1>
  
        <div className="flex gap-6">
          <a href="/" className="hover:text-yellow-200">Home</a>
          <a href="/posts" className="hover:text-yellow-200">Posts</a>
        </div>
      </nav>
    );
  }
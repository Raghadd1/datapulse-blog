type Post = {
    id: number;
    title: string;
    body: string;
  };
  
  export default async function PostsPage() {
    const res = await fetch("https://dummyjson.com/posts");
    const data = await res.json();
  
    const posts: Post[] = data.posts;
  
    return (
      <main className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 p-10">
        
        <h1 className="text-4xl font-extrabold text-center mb-10 text-emerald-700">
          📊 Latest Insights & stories
        </h1>
  
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(0, 12).map((post) => (
            <a
              key={post.id}
              href={`/posts/${post.id}`}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border-l-4 border-emerald-500"
            >
              <h2 className="font-bold text-lg text-gray-800 hover:text-emerald-600 transition">
                ✨ {post.title}
              </h2>
  
              <p className="text-gray-500 mt-3 text-sm">
                {post.body.slice(0, 90)}...
              </p>
  
              <p className="mt-4 text-emerald-600 font-medium text-sm">
                Read more →
              </p>
            </a>
          ))}
        </div>
      </main>
    );
  }
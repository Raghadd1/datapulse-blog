
type Post = {
  id: number;
  title: string;
  body: string;
};

export default async function PostsPage() {
  const response = await fetch("https://dummyjson.com/posts");
  const result = await response.json();

  const posts: Post[] = result.posts;

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 p-10">
      <h1 className="text-center text-4xl font-bold text-emerald-700 mb-10">
        Latest Insights & Stories
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 12).map((post) => (
         <a
         key={post.id}
         href={`/posts/${post.id}`}
         className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 border-l-4 border-emerald-500 hover:-translate-y-1"
       >
            <h2 className="text-lg font-semibold text-gray-800 hover:text-emerald-600">
              ✨ {post.title}
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              {post.body.slice(0, 90)}
            </p>

            <p className="mt-4 text-sm font-medium text-emerald-600">
              Read more →
            </p>
          </a>
        ))}
      </div>
    </main>
  );
}


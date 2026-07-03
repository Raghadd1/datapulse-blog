type Post = {
  id: number;
  title: string;
  body: string;
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PostDetail({ params }: Props) {
  const { id } = await params;

  const res = await fetch(
    `https://dummyjson.com/posts/${id}`
  );



  const post: Post = await res.json();

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center p-10">
      
      <div className="max-w-2xl bg-white p-10 rounded-3xl shadow-xl border">
        
        <h1 className="text-3xl font-extrabold text-gray-800 mb-6">
          ✨ {post.title}
        </h1>

        <p className="text-gray-700 leading-loose text-lg">
          {post.body}
        </p>

        <a
          href="/posts"
          className="inline-block mt-8 text-indigo-600 font-medium hover:underline"
        >
          ← Back to posts
        </a>

      </div>
    </main>
  );
}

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

  const response = await fetch(
    `https://dummyjson.com/posts/${id}`
  );

  const post: Post = await response.json();

  return (
    <main className="min-h-screen bg-emerald-50 p-10">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-5">
        ✨{post.title}
        </h1>

        <p className="text-gray-600 text-lg leading-relaxed">
          {post.body}
        </p>

        <a
          href="/posts"
          className="inline-block mt-6 text-emerald-600 hover:underline"
        >
          ← Back to posts
        </a>
      </div>
    </main>
  );
}
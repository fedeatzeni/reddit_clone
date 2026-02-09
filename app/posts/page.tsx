import { searchPosts } from "@/lib/actions";

type Post = {
  username: string;
  title: string;
  image_url?: string;
  created_at: Date;
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const { q } = await searchParams;
  const posts: Post[] = await searchPosts(q);

  // sort
  posts.sort((a, b) => {
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime(); // getTime trasform the object in a timestamp string
  });

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">Search results for "{q}"</h1>
      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <ul>
          {posts.map((post: Post, index: number) => (
            <li
              key={index}
              className="p-6 rounded-lg shadow-sm border border-gray-100 mb-4 bg-white"
            >
              <div className="text-xs text-gray-500 mb-2 font-medium">
                Posted by u/{post.username}
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                {post.title}
              </h2>
              {post.image_url && (
                <img
                  className="max-w-full h-auto rounded-md mt-2"
                  src={post.image_url}
                  alt={post.title}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

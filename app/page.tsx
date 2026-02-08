import { getPosts } from "@/lib/actions";

type Post = {
  username: string;
  title: string;
  image_url?: string;
  created_at: Date;
};

export default async function Home() {
  const posts: Post[] = await getPosts();

  // date sort
  // console.log(posts);
  posts.sort((a, b) => {
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime(); // getTime trasform the object in a timestamp string
  });

  return (
    <ul>
      {posts.map((post: Post, index: number) => (
        <li
          key={index}
          className="p-6 rounded-lg shadow-sm border border-gray-100"
        >
          <div className="text-xs text-gray-500 mb-2 font-medium">
            Posted by u/{post.username}
          </div>
          <h2 className="text-lg font-semibold text-gray-900">{post.title}</h2>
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
  );
}

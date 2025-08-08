import { useSelector } from "react-redux";
import PostCard from "./PostCard";

const PostList = () => {
  const posts = useSelector((state) => state.posts);

  return (
    <div className=" mx-auto space-y-4  ">
      {posts.length > 0 ? (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      ) : (
        <p className="text-center text-gray-600 dark:text-white">
          No posts yet!
        </p>
      )}
    </div>
  );
};

export default PostList;

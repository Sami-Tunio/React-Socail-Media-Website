import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";
import AddPostForm from "../components/AddPostForm";
import Stories from "../components/Stories";

const Home = () => {
  const posts = useSelector((state) => state.posts.posts);

  return (
    <div className="bg-gray-100 h-screen">
      {/* ✅ Navbar */}
      <Navbar />
      <div className="flex">
        {/* ✅ Main Content */}
        <div className="flex-grow  ">
          {/* ✅ Stories Section */}
          <Stories />

          {/* ✅ Create Post Section */}
          <AddPostForm />

          {/* ✅ All Posts */}
          <div className="mt-6 space-y-4 flex flex-wrap gap-[40px] ml-5 ">
            {posts.length > 0 ? (
              posts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <p className="text-center text-gray-500">No posts found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

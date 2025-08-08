import { useState } from "react";
import { useDispatch } from "react-redux";
import { deletePost, likePost, dislikePost } from "../redux/postsSlice";
import { FaThumbsUp, FaThumbsDown, FaTrash } from "react-icons/fa";

const PostCard = ({ post }) => {
  const dispatch = useDispatch();
  const [likes, setLikes] = useState(post.likes);
  const [dislikes, setDislikes] = useState(post.dislikes);

  return (
    <div className=" p-4 shadow-md border bg-emerald-400 dark:border-gray-700 max-w-[400px] rounded-2xl max-h-[400px]">
      <p className="text-gray-800  dark:text-black">{post.content}</p>

      {post.media && (
        <div className="mt-2">
          {post.media.type === "image" ? (
            <img
              src={post.media.url}
              alt="Post Media"
              className="max-w-[300px] max-h-[300px] m-5"
            />
          ) : (
            <video controls className="w-full rounded-md">
              <source src={post.media.url} type="video/mp4" />
            </video>
          )}
        </div>
      )}

      <div className="flex items-center gap-x-[29px] mt-3 ml-6 mb-2 ">
        <div className="flex space-x-4 ">
          <button
            onClick={() => {
              dispatch(likePost(post.id));
              setLikes((prev) => prev + 1);
            }}
            className="flex items-center space-x-2 px-3 py-1 rounded-md text-blue-500 hover:bg-blue-200 transition"
          >
            <FaThumbsUp className="text-lg" /> <span>{likes}</span>
          </button>

          <button
            onClick={() => {
              dispatch(dislikePost(post.id));
              setDislikes((prev) => prev + 1);
            }}
            className="flex items-center space-x-2 px-3 py-1 rounded-md text-red-500 hover:bg-red-200 transition"
          >
            <FaThumbsDown className="text-lg" /> <span>{dislikes}</span>
          </button>
        </div>

        <button
          onClick={() => dispatch(deletePost(post.id))}
          className=" px-3 py-1 rounded-md text-green-800 hover:bg-gray-900 transition"
        >
          <FaTrash className="text-lg mr-3" />
        </button>
      </div>
    </div>
  );
};

export default PostCard;

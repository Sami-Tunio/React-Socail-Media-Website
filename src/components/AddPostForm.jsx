import { useState } from "react";
import { useDispatch } from "react-redux";
import { addPost } from "../redux/postsSlice";

const AddPostForm = () => {
  const [content, setContent] = useState("");
  const [media, setMedia] = useState(null);
  const dispatch = useDispatch();

  const handleMediaChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      setMedia({
        url: fileURL,
        type: file.type.startsWith("image") ? "image" : "video",
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim() && !media) return;

    const newPost = {
      id: Date.now(),
      content,
      media,
      likes: 0,
      dislikes: 0,
    };

    dispatch(addPost(newPost));
    setContent("");
    setMedia(null);
  };

  return (
    <div className="bg-black text-white">
      <div className=" p-4 ">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
          className="w-[400px] p-2 border rounded-md "
        ></textarea>

        <input
          type="file"
          accept="image/*, video/*"
          onChange={handleMediaChange}
          className="mt-2 flex justify-center"
        />

        {media && (
          <div className="mt-2 ">
            {media.type === "image" ? (
              <img
                src={media.url}
                alt="Preview"
                className="w-[300px] rounded-md"
              />
            ) : (
              <video controls className="w-full rounded-md">
                <source src={media.url} type="video/mp4" />
              </video>
            )}
          </div>
        )}
        <button
          onClick={handleSubmit}
          className="mt-1 bg-yellow-400 text-white px-4 py-2  rounded-md"
        >
          Post
        </button>
      </div>
    </div>
  );
};

export default AddPostForm;

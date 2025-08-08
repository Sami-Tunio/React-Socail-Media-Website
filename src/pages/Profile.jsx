import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import PostCard from "../components/PostCard";
import Navbar from "../components/Navbar";

const Profile = () => {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(localStorage.getItem("name") || "Abu");
  const [bio, setBio] = useState(
    localStorage.getItem("bio") || "Frontend Developer"
  );
  const [profilePic, setProfilePic] = useState(
    localStorage.getItem("profilePic") || "https://via.placeholder.com/150"
  );

  const posts = useSelector((state) => state.posts.posts); // ✅ Redux se posts le rahe hain

  useEffect(() => {
    localStorage.setItem("name", name);
    localStorage.setItem("bio", bio);
    localStorage.setItem("profilePic", profilePic);
  }, [name, bio, profilePic]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfilePic(imageUrl);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center p-6 bg-gray-100 dark:bg-gray-500 w-full mx-auto ">
        {/* ✅ Profile Details */}
        <img
          src={profilePic}
          alt="Profile"
          className="w-32 h-32 rounded-full shadow-md border-4 border-blue-500"
        />
        {editing ? (
          <div className="mt-4 w-full">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white cursor-pointer"
            />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Name"
            />
            <input
              type="text"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Bio"
            />
            <button
              onClick={() => setEditing(false)}
              className="mt-4 w-full bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
            >
              Save Profile
            </button>
          </div>
        ) : (
          <div className="text-center mt-4">
            <h2 className="text-xl font-bold dark:text-white">{name}</h2>
            <p className="text-gray-600 dark:text-gray-300">{bio}</p>
            <button
              onClick={() => setEditing(true)}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Edit Profile
            </button>
          </div>
        )}

        {/* ✅ User Posts Section */}
        <div className="mt-6 w-full">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Your Posts
          </h3>

          {posts.length > 0 ? (
            <div className="space-y-4 flex flex-wrap justify-between">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No posts yet.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Profile;

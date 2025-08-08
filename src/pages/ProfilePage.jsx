// src/pages/ProfilePage.jsx

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import UploadImage from "../components/UploadImage"; // Import the UploadImage component

const ProfilePage = () => {
  const user = useSelector((state) => state.user); // Assuming you have user data in Redux state
  const posts = useSelector((state) => state.posts.posts); // Assuming posts are in Redux state

  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    // Load profile image from localStorage if it exists
    const savedProfileImage = localStorage.getItem("profileImage");
    if (savedProfileImage) {
      setProfileImage(savedProfileImage);
    }
  }, []);

  const handleProfileImageUpload = (uploadedImage) => {
    // Save to localStorage
    localStorage.setItem("profileImage", uploadedImage);
    setProfileImage(uploadedImage);
  };

  return (
    <div className="container mx-auto p-6 bg-gray-100 min-h-screen">
      <div className="profile-header flex flex-col items-center bg-white p-6 rounded-lg shadow-md mb-8">
        <h1 className="text-3xl font-semibold mb-4">{user.name}'s Profile</h1>
        <div className="profile-image mb-4">
          <img
            src={profileImage || "/default-profile.jpg"}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-indigo-600 object-cover mb-4"
          />
          <UploadImage
            postId="profile"
            onImageUpload={handleProfileImageUpload}
          />
        </div>
      </div>

      <div className="posts-section">
        <h2 className="text-2xl font-semibold mb-4">Your Posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="post-card bg-white p-4 rounded-lg shadow-md"
            >
              <p className="mb-4">{post.content}</p>
              {post.image && (
                <img
                  src={post.image}
                  alt="Post Image"
                  className="w-full h-48 object-cover rounded-lg"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

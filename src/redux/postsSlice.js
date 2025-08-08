import { createSlice } from "@reduxjs/toolkit";

// Get posts from localStorage
const savedPosts = JSON.parse(localStorage.getItem("posts")) || [];

const postsSlice = createSlice({
  name: "posts",
  initialState: { posts: savedPosts },
  reducers: {
    addPost: (state, action) => {
      state.posts.unshift(action.payload);
      localStorage.setItem("posts", JSON.stringify(state.posts));
    },
    deletePost: (state, action) => {
      state.posts = state.posts.filter((post) => post.id !== action.payload);
      localStorage.setItem("posts", JSON.stringify(state.posts));
    },
    likePost: (state, action) => {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.likes += 1;
        localStorage.setItem("posts", JSON.stringify(state.posts));
      }
    },
    dislikePost: (state, action) => {
      const post = state.posts.find((post) => post.id === action.payload);
      if (post) {
        post.dislikes += 1;
        localStorage.setItem("posts", JSON.stringify(state.posts));
      }
    },
  },
});

export const { addPost, deletePost, likePost, dislikePost } =
  postsSlice.actions;
export default postsSlice.reducer;

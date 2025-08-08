// src/utils/auth.js

// Example of a basic authentication check
export const isAuthenticated = () => {
  // LocalStorage mein user data ko check karte hain
  return localStorage.getItem("user") !== null;
};

// Example for getting user info
export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

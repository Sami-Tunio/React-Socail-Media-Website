import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Login from "../pages/LoginPage";

const LazyHome = lazy(() => import("../pages/Home"));
const LazyProfile = lazy(() => import("../pages/Profile"));

const Routering = () => {
  return (
    <Router>
      <Suspense fallback={<div className="text-center">Loading...</div>}>
        <Routes>
          <Route path="/login" element={<Login />} />
          {/* ✅ LazyHome ko use karo */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <LazyHome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <LazyHome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <LazyProfile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default Routering;

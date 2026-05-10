import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children }) => {
  const { authUser, loading } = useSelector(
    (store) => store.user,
  );

  console.log("AUTH USER:", authUser);
  console.log("LOADING:", loading);

  if (loading) {
    return (
      <div
        className="
          flex
          h-screen
          items-center
          justify-center
          bg-[#030712]
          text-white
        "
      >
        Loading...
      </div>
    );
  }

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
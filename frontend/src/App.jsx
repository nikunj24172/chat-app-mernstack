import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import SignUp from "./components/SignUp";
import HomePage from "./components/HomePage";
import Login from "./components/Login";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";
import { Toaster } from "react-hot-toast";
import { setAuthUser,setLoading  } from "./redux/userSlice";
import axiosConfig from "./api/axiosInstance";
import ProtectedRoute from "./components/ProtectedRoute";

const router = createBrowserRouter([
 {
  path: "/",
  element: (
    <ProtectedRoute>
      <HomePage />
    </ProtectedRoute>
  ),
},
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);


function App() {
  const dispatch = useDispatch();
useEffect(() => {
  const getProfile = async () => {
    try {
      const res = await axiosConfig.get("/api/v1/user/profile");

      dispatch(setAuthUser(res.data.user));
    } catch (error) {
      dispatch(setAuthUser(null));
    } finally {
      dispatch(setLoading(false));
    }
  };

  getProfile();
}, [dispatch]);
  return (
    <>
     <Toaster/>
    <div className="p-4 h-screen flex items-center justify-center">
      <RouterProvider router={router}/>
    </div>
    </>
   
  );
}

export default App;

import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layout/MainLayout/MainLayout";
import Feed from "../Pages/Feed/Feed";
import AuthLayout from "../Layout/AuthLayout/AuthLayout";
import Login from "../Pages/Login/Login";
import SignUp from "../Pages/SignUp/SignUp";
import Notfound from "../Pages/Notfound/Notfound";
import UserLayout from "../Layout/UserLayout/UserLayout";
import Profile from "../Pages/Profile/Profile";
import Setting from "../Pages/Setting/Setting";
import PostDetails from "../Pages/PostDetails/PostDetails";
import AuthProtectedRoute from "../Components/AuthProtectedRoute/AuthProtectedRoute";
import ProtectedRoute from "../Components/ProtectedRoute/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "",
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Feed /> },
      { path: "feed", element: <Feed /> },
      { path: "*", element: <Notfound /> },
    ],
  },
  {
    path: "auth",
    element: (
      <AuthProtectedRoute>
        <AuthLayout />
      </AuthProtectedRoute>
    ),
    children: [
      { index: true, element: <Login /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <SignUp /> },
      { path: "*", element: <Notfound /> },
    ],
  },
  {
    path: "user",
    element: (
      <ProtectedRoute>
        <UserLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "Profile", element: <Profile /> },
      { path: "setting", element: <Setting /> },
      { path: "postdetails/:postId", element: <PostDetails /> },
      { path: "*", element: <Notfound /> },
    ],
  },
]);
export default router;

import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import UsersPage from "../pages/users/UsersPage";
import PostsPage from "../pages/posts/PostsPage";
import CommentsPage from "../pages/comments/CommentsPage";
import PhotosPage from "../pages/photos/PhotosPage";
import { ComplexPage } from "../pages/complex/ComplexPage";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "users", element: <UsersPage /> },
      { path: "posts", element: <PostsPage /> },
      { path: "comments", element: <CommentsPage /> },
      { path: "photos", element: <PhotosPage /> },
      { path: "complex", element: <ComplexPage /> },
    ],
  },
]);

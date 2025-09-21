import { createBrowserRouter } from "react-router";
import RootLayout from "./Layouts/RootLayout";
import HomePage from "./components/HomePage";
import Posts from "../pages/Posts";
import CreatePost from "../pages/CreatePost";
import SinglePost from "../pages/SinglePost";


export const router = createBrowserRouter([
  {
    path: "/",
    Component:RootLayout,
    children:[
      {
        index:true,
        Component:HomePage
      },
      {
        path:"/articles",
        Component:Posts
      },
      {
        path:"/posts/:id",
        Component:SinglePost
      },
      {
        path:"/posts/create",
        Component:CreatePost
      }
    ]
  },
]);





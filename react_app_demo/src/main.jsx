import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './components/Home'
import Course from './components/Course'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home name="Amazon" des="Hi i am easy to learn" price="$454"/>
  },
  {
    path: "/Course",
    element: <Course name="Flipkart" des="Hi i am easy to understand" price="$4564"/>
  }
]);

const root = createRoot(document.getElementById("root"));

root.render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
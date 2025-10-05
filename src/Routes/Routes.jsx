import React, { Children, Component } from "react";

import { createBrowserRouter } from "react-router-dom"; // Use react-router-dom
import { RouterProvider } from "react-router-dom";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import BookDetails from "../pages/BookDetails/BookDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        path: "/",
        // 🚨 FIX 1: Make the loader function async and await the response.json()
        loader: async () => {
          const res = await fetch(
            "https://raw.githubusercontent.com/ProgrammingHero1/boi-poka-Book-Vibe-Resources/refs/heads/main/data/booksData.json"
          );
          // 🚨 FIX 2: Check for errors and throw a Response if not okay (optional but recommended)
          if (!res.ok) {
            throw new Response("Failed to fetch data", { status: res.status });
          }
          return res.json(); // <-- Return the parsed JSON data
        },
        // 🚨 FIX 3: In modern React Router (v6+), use the 'element' prop, not 'component'.
        element: <Home />,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/BookDetails/:id",
        loader: async () => {
          const res = await fetch(
            "https://raw.githubusercontent.com/ProgrammingHero1/boi-poka-Book-Vibe-Resources/refs/heads/main/data/booksData.json"
          );
          // 🚨 FIX 2: Check for errors and throw a Response if not okay (optional but recommended)
          if (!res.ok) {
            throw new Response("Failed to fetch data", { status: res.status });
          }
          return res.json(); // <-- Return the parsed JSON data
        },
        Component: BookDetails,
      },
    ],
  },
]);

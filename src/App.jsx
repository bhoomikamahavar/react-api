import React from 'react'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import Header from "./common/Header"
import Footer from "./common/Footer"
import Home from "./pages/Home"
import ProductView from "./pages/ProductView"
const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

const App = () => {

  const router =
    createBrowserRouter([
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            path: "/",
            element: <Home />,
          },
          {
            path: "/product/:id",
            element: <ProductView />
          },
        ],
      },
    ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
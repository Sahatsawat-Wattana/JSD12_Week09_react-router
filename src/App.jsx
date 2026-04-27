import { createBrowserRouter, RouterProvider } from "react-router-dom"



const router = createBrowserRouter([{
  path:"/",
  element: <Layout />,
}])





export default function App() {
  return <RouterProvider router={router} />;
}

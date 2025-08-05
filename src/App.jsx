import { createBrowserRouter, RouterProvider } from "react-router-dom";
function App() {
  const route = createBrowserRouter([
    {
      path: "",
      element: <AuthLayout />
    },
    {
      path: "",
      element: <MainLayout />,
      children: [
        {
          path: "home",
          element: <Home />
        }
      ]
    }
  ]);

  return <RouterProvider router={route} />;
}

export default App;
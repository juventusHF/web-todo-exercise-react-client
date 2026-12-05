import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {createBrowserRouter, Navigate, RouterProvider} from "react-router";
import "./index.css";
import {Layout} from "./components/Layout/Layout.tsx";
import {TodoCreatePage} from "./pages/TodoCreatePage/TodoCreatePage.tsx";
import {TodoListPage} from "./pages/TodoListPage/TodoListPage.tsx";
import {TodoDetailsPage} from "./pages/TodoDetailsPage/TodoDetailsPage.tsx";
import {WelcomePage} from "./pages/WelcomePage/WelcomePage.tsx";
import {ErrorPage} from "./pages/ErrorPage/ErrorPage.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    // shown for every URL that matches no route (and for errors thrown while rendering)
    errorElement: <ErrorPage/>,
    children: [
      {index: true, element: <Navigate to="/todos" replace/>}, // Redirects the "/" path to "/todos"
      {
        path: "todos",
        element: <Layout/>,
        children: [
          {index: true, element: <WelcomePage/>},
          {path: "create", element: <TodoCreatePage/>},
          {path: "list", element: <TodoListPage/>},
          {path: ":todoId", element: <TodoDetailsPage/>},
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
);

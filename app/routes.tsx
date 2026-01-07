import { createBrowserRouter } from "react-router-dom";
import Root from "./root";
import Home from "./routes/home";
import { action as addMemoryAction } from "./routes/add";
import Add from "./components/AddMemory";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { 
        path: "add", 
        element: <Add />, 
        action: addMemoryAction, 
      },
    ],
  },
]);
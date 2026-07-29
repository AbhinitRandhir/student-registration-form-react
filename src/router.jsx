import { createBrowserRouter } from "react-router-dom";

import App from "./App";

import Home from "./pages/Home";
import ControlledForm from "./pages/ControlledForm";
import UncontrolledForm from "./pages/UncontrolledForm";
import HookForm from "./pages/HookForm";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "controlled",
        element: <ControlledForm />,
      },
      {
        path: "uncontrolled",
        element: <UncontrolledForm />,
      },
      {
        path: "hook-form",
        element: <HookForm />,
      },
    ],
  },
]);

export default router;
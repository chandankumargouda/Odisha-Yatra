import { RouterProvider } from "react-router-dom";
import { router } from "./app.routes.jsx";

import { AuthProvider } from "./context/auth.context.jsx";
import { SuperAdminProvider } from "./context/SuperAdminContext";

function App() {
  return (
    <AuthProvider>
      <SuperAdminProvider>
        <RouterProvider router={router} />
      </SuperAdminProvider>
    </AuthProvider>
  );
}

export default App;
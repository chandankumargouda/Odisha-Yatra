import { createBrowserRouter, Navigate } from "react-router-dom";
import Home from "./pages/Home";

// Authentication pages
import Chooseregistration from "./pages/Chooseregistration";
import ManagerRegister from "./pages/ManagerRegister";
import ManagerLogin from "./pages/ManagerLogin";
import VisiterRegister from "./pages/VisiterRegister";
import VisitorLogin from "./pages/VisitorLogin";
import Explore from "./pages/Explore";
import About from "./pages/About";
import PlaceDetails from "./pages/PlaceDetails";
import Protected from "./components/Protected";
import ProtectedManager from "./components/ProtectedManager";
import SuperAdminLogin from "./pages/super-admin/SuperAdminLogin";
import AddDestination from "./pages/manager/AddDestination";
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import MyDestinations from "./pages/manager/MyDestinations";
import ProtectedSuperAdmin from "./components/ProtectedSuperAdmin";
import SuperAdminDashboard from "./pages/super-admin/SuperAdminDashboard";
import PendingDestinations from "./pages/super-admin/PendingDestinations";
import ManageDestinations from "./pages/super-admin/ManageDestinations";
const router = createBrowserRouter([
  // Home and public pages
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/explore",
    element: (
      <Protected>
        <Explore />
      </Protected>
    ),
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/places/:id",
    element: <PlaceDetails />,
  },

  // Registration
  {
    path: "/register",
    element: <Chooseregistration />,
  },
  {
    path: "/register/visitor",
    element: <VisiterRegister />,
  },
  {
    path: "/register/manager",
    element: <ManagerRegister />,
  },

  // Login
  {
    path: "/login",
    element: <Navigate to="/login/visitor" replace />,
  },
  {
    path: "/login/visitor",
    element: <VisitorLogin />,
  },
  {
    path: "/login/manager",
    element: <ManagerLogin />,
  },
  // Super Admin routes
  {
    path: "/super-admin/login",
    element: <SuperAdminLogin />,
  },
  {
 path: "/super-admin/dashboard",
  element: (
    <ProtectedSuperAdmin>
      <SuperAdminDashboard />
    </ProtectedSuperAdmin>
  ),
  },
  {
  path: "/super-admin/pending-destinations",
  element: (
    <ProtectedSuperAdmin>
      <PendingDestinations />
    </ProtectedSuperAdmin>
  ),
},
{
  path: "/super-admin/places",
  element: (
    <ProtectedSuperAdmin>
      <ManageDestinations />
    </ProtectedSuperAdmin>
  ),
},
  {
  path: "/manager/add-destination",
  element: (
    <ProtectedManager>
      <AddDestination />
    </ProtectedManager>
  ),
},
{
  path: "/manager/dashboard",
  element: (
    <ProtectedManager>
      <ManagerDashboard />
    </ProtectedManager>
  ),
},
{
  path: "/manager/my-destinations",
  element: (
    <ProtectedManager>
      <MyDestinations />
    </ProtectedManager>
  ),
},

],{
    future: {
      v7_startTransition: true,
    },
  });

export { router };

import { createBrowserRouter, RouterProvider, Outlet } from "react-router";

import HomePage from "./features/provity/ui/pages/HomePage";
import RegisterPage from "./features/provity/ui/pages/RegisterPage";
import LoginPage from "./features/provity/ui/pages/LoginPage";
import OTPVerification from "./features/provity/ui/components/OTPVerification";
import DashboardPage from "./features/provity/ui/pages/DashboardPage";
import TodayFlow from "./features/provity/ui/components/TodayFlow";
import FlowPage from "./features/provity/ui/pages/FlowPage";
import AuthHydration from "./features/provity/ui/components/AuthHydration";
import OnlyGoogleOauth from "./features/provity/ui/components/OnlyGoogleOauth";
import SmoothScroll from "./features/provity/ui/components/SmoothScroll";
import ManagementPage from "./features/provity/ui/pages/ManagementPage";
import CreatePlanForm from "./features/provity/ui/pages/CreatePlanForm";
import ManagementPlanDetails from "./features/provity/ui/components/ManagementPlanDetails";
import ManagementTaskDetails from "./features/provity/ui/pages/ManagementTaskDetails";
import ForMePage from "./features/provity/ui/pages/ForMePage";
import ManagePage from "./features/provity/ui/pages/ManagePage";
import AIAgentPage from "./features/agent/ui/pages/AIAgentPage";

const RootLayout = () => {
  return (
    <SmoothScroll>
      {" "}
      <AuthHydration /> <Outlet />{" "}
    </SmoothScroll>
  );
};

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/auth/register",
        element: <RegisterPage />,
      },
      {
        path: "/auth/login",
        element: <LoginPage />,
      },
      {
        path: "/auth/verify",
        element: <OTPVerification />,
      },
      {
        path: "/auth/verify-oauth",
        element: <OnlyGoogleOauth />,
      },
      {
        path: "/dashboard",
        element: <DashboardPage />,
      },
      {
        path: "/dashboard/flow",
        element: <FlowPage />,
      },
      {
        path: "/dashboard/add-flow",
        element: <TodayFlow />,
      },
      {
        path: "/dashboard/management",
        element: <ManagementPage />,
      },
      {
        path: "/dashboard/management/create-plan",
        element: <CreatePlanForm />,
      },
      {
        path: "/dashboard/management/details",
        element: <ManagementPlanDetails />,
      },
      {
        path: "/dashboard/managementTask/details",
        element: <ManagementTaskDetails />,
      },
      {
        path: "/dashboard/forme",
        element: <ForMePage />,
      },
      {
        path: "/dashboard/manage",
        element: <ManagePage />,
      },
      {
        path: "/dashboard/agent",
        element: <AIAgentPage />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;

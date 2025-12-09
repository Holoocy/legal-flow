// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/globals.css";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
import { LitigationManagement } from "./components/LitigationManagement";
import { ContractManagement } from "./components/ContractManagement";
import { GarnisheeManagement } from "./components/GarnisheeManagement";
import { DocumentManagement } from "./components/DocumentManagement";
import { EmailIntelligence } from "./components/EmailIntelligence";
import { CalendarView } from "./components/CalendarView";
import { EscalationManagement } from "./components/EscalationManagement";
import { Toaster } from "./components/ui/sonner";

// Define the router ONCE — this was your main bug (you declared it twice!)
const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/litigation",
    element: <LitigationManagement />,
  },
  {
    path: "/contracts",
    element: <ContractManagement />,
  },
  {
    path: "/garnishee",
    element: <GarnisheeManagement />,
  },
  {
    path: "/documents",
    element: <DocumentManagement />,
  },
  {
    path: "/emails",
    element: <EmailIntelligence />,
  },
  {
    path: "/calendar",
    element: <CalendarView />,
  },
  {
    path: "/escalations",
    element: <EscalationManagement />,
  },
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
]);

// Render once and correctly
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
    <Toaster />
  </React.StrictMode>
);

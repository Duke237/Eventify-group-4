import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index.tsx";
import InterestsPage from "./pages/InterestsPage.tsx";
import EventDetail from "./pages/EventDetail.tsx";
import DownloadApp from "./pages/DownloadApp.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";
import NotFound from "./pages/NotFound.tsx";
import AdminDashboard from "./pages/AdminDashboard.tsx";
import CheckoutPage from "./pages/CheckoutPage.tsx";
import CreateEvent from "./pages/CreateEvent.tsx";
import MyTickets from "./pages/MyTickets.tsx";
import UserProfile from "./pages/UserProfile.tsx";
import Notifications from "./pages/Notifications.tsx";
import CategoryPage from "./pages/CategoryPage.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/interests" element={<InterestsPage />} />
            <Route path="/event/:id" element={<EventDetail />} />
            <Route path="/download/:platform" element={<DownloadApp />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/create-event" element={<CreateEvent />} />
            <Route path="/my-tickets" element={<MyTickets />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/category/:categoryId" element={<CategoryPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

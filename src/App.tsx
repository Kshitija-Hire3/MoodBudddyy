import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { UserProvider } from "@/contexts/UserContext";
import Landing from "./pages/Landing";
import NameInput from "./pages/NameInput";
import Personalization from "./pages/Personalization";
import Dashboard from "./pages/Dashboard";
import MoodTracker from "./pages/MoodTracker";
import Chatbot from "./pages/Chatbot";
import Journal from "./pages/Journal";
import Podcasts from "./pages/Podcasts";
import Statistics from "./pages/Statistics";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <UserProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/name" element={<NameInput />} />
              <Route path="/personalization" element={<Personalization />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/mood" element={<MoodTracker />} />
              <Route path="/chat" element={<Chatbot />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="/podcasts" element={<Podcasts />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </UserProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;

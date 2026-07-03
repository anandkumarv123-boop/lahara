import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DefaultProviders } from "./components/providers/default.tsx";
import AuthCallback from "./pages/auth/Callback.tsx";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import LaharaLoader from "./components/ui/lahara-loader.tsx";
import { useAuth } from "./hooks/use-auth.ts";

function AppRoutes() {
  const { isLoading } = useAuth();

  if (isLoading) {
    return <LaharaLoader />;
  }

  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <DefaultProviders>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </DefaultProviders>
  );
}

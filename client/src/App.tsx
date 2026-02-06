import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Documentation from "./pages/Documentation";
import Blog from "./pages/Blog";
import Showcase from "./pages/Showcase";
import Integrations from "./pages/Integrations";
import AgentDashboard from "./pages/AgentDashboard";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/documentation"} component={Documentation} />
      <Route path={"/blog"} component={Blog} />
      <Route path={"/blog/:slug"} component={Blog} />
      <Route path={"/showcase"} component={Showcase} />
      <Route path={"/integrations"} component={Integrations} />
      <Route path={"/dashboard"} component={AgentDashboard} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

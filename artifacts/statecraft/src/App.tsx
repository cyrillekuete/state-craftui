import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'motion/react';
import { Route, Router as WouterRouter, Switch, useLocation } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import { Shell } from '@/components/site/shell';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from '@/hooks/use-theme';
import AdminSponsorships from '@/pages/admin-sponsorships';
import Home from '@/pages/home';
import NotFound from '@/pages/not-found';
import PatternDetail from '@/pages/pattern-detail';
import Sponsor from '@/pages/sponsor';
import SponsorSuccess from '@/pages/sponsor-success';

const queryClient = new QueryClient();

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
              <Shell>
                <RoutedErrorBoundary>
                  <Switch>
                    <Route path="/" component={Home} />
                    <Route path="/patterns/:slug" component={PatternDetail} />
                    <Route path="/sponsor" component={Sponsor} />
                    <Route path="/sponsor/success" component={SponsorSuccess} />
                    <Route path="/admin/sponsorships" component={AdminSponsorships} />
                    <Route component={NotFound} />
                  </Switch>
                </RoutedErrorBoundary>
              </Shell>
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </MotionConfig>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;

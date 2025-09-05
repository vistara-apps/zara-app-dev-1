import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PrivyProvider } from '@privy-io/react-auth';
import { AppShell } from './components/AppShell';
import { HomePage } from './pages/HomePage';
import { RightsPage } from './pages/RightsPage';
import { RecordingPage } from './pages/RecordingPage';
import { EducationPage } from './pages/EducationPage';
import { ProfilePage } from './pages/ProfilePage';
import { OnboardingPage } from './pages/OnboardingPage';
import { useAppStore } from './stores/appStore';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 10, // 10 minutes
    },
  },
});

function AppContent() {
  const { isOnboarded } = useAppStore();

  if (!isOnboarded) {
    return <OnboardingPage />;
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/rights" element={<RightsPage />} />
        <Route path="/recording" element={<RecordingPage />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </AppShell>
  );
}

function App() {
  return (
    <PrivyProvider
      appId={import.meta.env.VITE_PRIVY_APP_ID || 'demo-app-id'}
      config={{
        appearance: {
          theme: 'dark',
          accentColor: '#10B981',
        },
        embeddedWallets: {
          createOnLogin: 'users-without-wallets',
        },
      }}
    >
      <QueryClientProvider client={queryClient}>
        <Router>
          <div className="min-h-screen bg-bg text-textPrimary">
            <AppContent />
          </div>
        </Router>
      </QueryClientProvider>
    </PrivyProvider>
  );
}

export default App;

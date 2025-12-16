import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { Loader2 } from 'lucide-react';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'));
const LiveStatus = lazy(() => import('./pages/LiveStatus'));
const PNRStatusPage = lazy(() => import('./pages/PNRStatusPage'));
const SearchTrain = lazy(() => import('./pages/SearchTrain'));
const Assistant = lazy(() => import('./pages/Assistant'));

const LoadingFallback = () => (
  <div className="flex h-screen items-center justify-center bg-gray-50">
    <div className="flex flex-col items-center">
      <Loader2 className="animate-spin text-blue-700 h-10 w-10 mb-4" />
      <p className="text-gray-500 font-medium">Loading Resources...</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/status" element={<LiveStatus />} />
            <Route path="/pnr" element={<PNRStatusPage />} />
            <Route path="/search" element={<SearchTrain />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </HashRouter>
  );
};

export default App;

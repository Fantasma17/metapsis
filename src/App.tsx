import { Toaster } from '../src/components/ui/sonner';
import { TooltipProvider } from '../src/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './components/store/store';

import Layout from './components/Layout';
import Home from './components/pages/Home';
import Login from './components/pages/Login';
import Dashboard from './components/pages/Dashboard';
import Chat from './components/pages/Chat';
import Questionnaire from './components/pages/Questionnaire';
import NotFound from './components/pages/NotFound';
import ProtectedRoute from './components/router/ProtectedRoute';

const queryClient = new QueryClient();

const App = () => (
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/app" element={<Layout />}>
              <Route 
                path="dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="questionnaire" 
                element={
                  <ProtectedRoute allowedRoles={['patient']}>
                    <Questionnaire />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="chat" 
                element={
                  <ProtectedRoute allowedRoles={['patient']}>
                    <Chat />
                  </ProtectedRoute>
                } 
              />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </Provider>
);

export default App;
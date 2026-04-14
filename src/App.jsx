import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { AuthProvider } from './containers/auth-context/AuthContext';
import { CartProvider } from './containers/cart-context/CartContext';
import Header from './components/header/Header';
import ProtectedRoute from './components/protected-route/ProtectedRoute';

// Lazy-loaded screens for code splitting
const Login = lazy(() => import('./screens/login/Login'));
const Shopping = lazy(() => import('./screens/shopping/Shopping'));
const Confirmation = lazy(() => import('./screens/confirmation/Confirmation'));
const Premium = lazy(() => import('./screens/premium/Premium'));
const NotFound = lazy(() => import('./screens/not-found/NotFound'));

const PageLoader = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 'calc(100vh - 3.5rem)',
  }}>
    <div style={{
      width: '2.5rem',
      height: '2.5rem',
      border: '0.1875rem solid #e0e0e0',
      borderTopColor: '#1a1a1a',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite',
    }} />
  </div>
);

const AppLayout = ({ children, showHeader = true }) => (
  <>
    {showHeader && <Header />}
    <Suspense fallback={<PageLoader />}>
      {children}
    </Suspense>
  </>
);

AppLayout.propTypes = {
  children: PropTypes.node.isRequired,
  showHeader: PropTypes.bool,
};

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/categories/couches" replace />} />

            <Route
              path="/login"
              element={
                <AppLayout showHeader={false}>
                  <Login />
                </AppLayout>
              }
            />

            <Route
              path="/categories/:categoryId"
              element={
                <AppLayout>
                  <Shopping />
                </AppLayout>
              }
            />

            <Route
              path="/confirmOrder"
              element={
                <AppLayout>
                  <Confirmation />
                </AppLayout>
              }
            />

            <Route
              path="/premium"
              element={
                <AppLayout>
                  <ProtectedRoute>
                    <Premium />
                  </ProtectedRoute>
                </AppLayout>
              }
            />

            <Route
              path="*"
              element={
                <AppLayout>
                  <NotFound />
                </AppLayout>
              }
            />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './components/ui';

import ProtectedRoute from './components/ProtectedRoute';
import RoleRoute from './components/RoleRoute';
import AppLayout from './components/layout/AppLayout';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import PtDashboard from './pages/PtDashboard';
import ClientDashboard from './pages/ClientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';

// Redirect authenticated users away from auth pages
function AuthRedirect({ children }) {
    const { isAuthenticated, isLoading, user } = useAuth();
    if (isLoading) return null;
    if (isAuthenticated) {
        const dashboards = {
            super_admin: '/admin',
            pt: '/pt/dashboard',
            client: '/dashboard',
        };
        return <Navigate to={dashboards[user?.role] || '/dashboard'} replace />;
    }
    return children;
}

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <ToastProvider>
                    <Routes>
                        {/* Public routes */}
                        <Route path="/" element={<Landing />} />
                        <Route
                            path="/login"
                            element={
                                <AuthRedirect>
                                    <Login />
                                </AuthRedirect>
                            }
                        />
                        <Route
                            path="/register"
                            element={
                                <AuthRedirect>
                                    <Register />
                                </AuthRedirect>
                            }
                        />

                        {/* Protected routes with app shell */}
                        <Route
                            element={
                                <ProtectedRoute>
                                    <AppLayout />
                                </ProtectedRoute>
                            }
                        >
                            {/* PT routes */}
                            <Route
                                path="/pt/dashboard"
                                element={
                                    <RoleRoute roles={['pt']}>
                                        <PtDashboard />
                                    </RoleRoute>
                                }
                            />
                            <Route
                                path="/pt/clients"
                                element={
                                    <RoleRoute roles={['pt']}>
                                        <PtDashboard />
                                    </RoleRoute>
                                }
                            />
                            <Route
                                path="/pt/workouts"
                                element={
                                    <RoleRoute roles={['pt']}>
                                        <PtDashboard />
                                    </RoleRoute>
                                }
                            />
                            <Route
                                path="/pt/exercises"
                                element={
                                    <RoleRoute roles={['pt']}>
                                        <PtDashboard />
                                    </RoleRoute>
                                }
                            />

                            {/* Client routes */}
                            <Route
                                path="/dashboard"
                                element={
                                    <RoleRoute roles={['client']}>
                                        <ClientDashboard />
                                    </RoleRoute>
                                }
                            />
                            <Route
                                path="/workouts"
                                element={
                                    <RoleRoute roles={['client']}>
                                        <ClientDashboard />
                                    </RoleRoute>
                                }
                            />
                            <Route
                                path="/progress"
                                element={
                                    <RoleRoute roles={['client']}>
                                        <ClientDashboard />
                                    </RoleRoute>
                                }
                            />
                            <Route
                                path="/measurements"
                                element={
                                    <RoleRoute roles={['client']}>
                                        <ClientDashboard />
                                    </RoleRoute>
                                }
                            />

                            {/* Admin routes */}
                            <Route
                                path="/admin"
                                element={
                                    <RoleRoute roles={['super_admin']}>
                                        <AdminDashboard />
                                    </RoleRoute>
                                }
                            />
                            <Route
                                path="/admin/trainers"
                                element={
                                    <RoleRoute roles={['super_admin']}>
                                        <AdminDashboard />
                                    </RoleRoute>
                                }
                            />
                            <Route
                                path="/admin/clients"
                                element={
                                    <RoleRoute roles={['super_admin']}>
                                        <AdminDashboard />
                                    </RoleRoute>
                                }
                            />
                            <Route
                                path="/admin/exercises"
                                element={
                                    <RoleRoute roles={['super_admin']}>
                                        <AdminDashboard />
                                    </RoleRoute>
                                }
                            />
                            <Route
                                path="/admin/settings"
                                element={
                                    <RoleRoute roles={['super_admin']}>
                                        <AdminDashboard />
                                    </RoleRoute>
                                }
                            />
                        </Route>

                        {/* 404 */}
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </ToastProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;

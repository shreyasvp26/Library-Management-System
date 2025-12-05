import { createContext, useContext, useState, useEffect } from 'react';
import * as authApi from '../api/auth';
import { setAccessToken } from '../api/client';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            try {
                // Check if we have a refresh token (in cookie or localStorage)
                // We try to refresh the token to get a valid access token
                // If this fails, we are not logged in.
                const refreshToken = localStorage.getItem('refreshToken');

                // If no refresh token in LS, and we assume it might be in cookie, we still try.
                // But to save a call if we know we are empty:
                // if (!refreshToken && !document.cookie.includes('refreshToken')) ... 
                // simpler to just try refresh.

                // However, if we want to support "Keep me logged in" vs session, 
                // usually we just try to refresh.

                // Note: client.js interceptor handles 401 on requests, but here we are initializing.
                // We can manually call the refresh endpoint using axios directly to avoid circular dependency or client interceptor issues on init.

                if (!refreshToken) {
                    setLoading(false);
                    return;
                }

                const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/refresh`, {
                    refreshToken
                }, {
                    withCredentials: true
                });

                const { access, refresh } = response.data;
                const accessToken = access.token;
                // Refresh endpoint doesn't return user, so we try to load from LS or keep null
                const storedUser = localStorage.getItem('user');
                const user = storedUser ? JSON.parse(storedUser) : null;

                setAccessToken(accessToken);
                setUser(user);
            } catch (error) {
                // Not authenticated
                console.log('Not authenticated or session expired');
                setAccessToken(null);
                setUser(null);
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('user');
            } finally {
                setLoading(false);
            }
        };

        initAuth();
    }, []);

    const login = async (credentials) => {
        try {
            const data = await authApi.login(credentials);
            const { user, tokens } = data;
            const accessToken = tokens.access.token;
            const refreshToken = tokens.refresh.token;

            setAccessToken(accessToken);
            setUser(user);

            // Store refresh token if provided (fallback)
            if (refreshToken) {
                localStorage.setItem('refreshToken', refreshToken);
            }

            // Store user info for convenience (optional)
            localStorage.setItem('user', JSON.stringify(user));

            return user;
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    };

    const logout = async () => {
        try {
            await authApi.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setAccessToken(null);
            setUser(null);
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

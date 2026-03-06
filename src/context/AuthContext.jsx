import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch session on initial load
        supabase.auth.getSession().then(({ data: { session } }) => {
            handleSession(session);
        });

        // Listen for auth state changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            handleSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    const handleSession = async (session) => {
        if (!session) {
            setUser(null);
            setLoading(false);
            return;
        }

        try {
            // Fetch complete profile from our backend
            const profileData = await authApi.getMe();

            setUser({
                ...session.user,
                ...profileData,
            });
        } catch (error) {
            console.error("Error fetching user profile:", error);
            // Fallback to Supabase user if backend fails
            setUser(session.user);
        } finally {
            setLoading(false);
        }
    };

    const loginWithMagicLink = async (email) => {
        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: window.location.origin,
            }
        });
        if (error) throw error;
    };

    const loginAsDoctor = async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) throw error;
        return data;
    };

    const logout = async () => {
        await supabase.auth.signOut();
        setUser(null);
    };

    const isDoctor = user?.role === 'doctor';
    const isPatient = user?.role === 'patient' || (!user?.role && !!user);
    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            isAuthenticated,
            isDoctor,
            isPatient,
            loginWithMagicLink,
            loginAsDoctor,
            logout,
            setUser,
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export default AuthContext;

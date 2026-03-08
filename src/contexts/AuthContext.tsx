import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

// Definindo os tipos para nosso contexto
interface AuthContextType {
    user: User | null;
    credits: number;
    loading: boolean;
    refreshCredits: () => Promise<void>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    credits: 0,
    loading: true,
    refreshCredits: async () => { },
    signOut: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [credits, setCredits] = useState<number>(0);
    const [loading, setLoading] = useState(true);

    // Função para buscar créditos no perfil
    const fetchCredits = async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('credits')
                .eq('id', userId)
                .single();

            if (data && !error) {
                setCredits(data.credits);
            }
        } catch (err) {
            console.error('Erro ao buscar créditos:', err);
        }
    };

    const refreshCredits = async () => {
        if (user) {
            await fetchCredits(user.id);
        }
    };

    const signOut = async () => {
        await supabase.auth.signOut();
    };

    useEffect(() => {
        // Busca sessão inicial
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchCredits(session.user.id).finally(() => setLoading(false));
            } else {
                setLoading(false);
            }
        });

        // Escuta mudanças de auth (login, logout)
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setUser(session?.user ?? null);
                if (session?.user) {
                    fetchCredits(session.user.id);
                } else {
                    setCredits(0);
                }
                setLoading(false);
            }
        );

        return () => subscription.unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{ user, credits, loading, refreshCredits, signOut }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

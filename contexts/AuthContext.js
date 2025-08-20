import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabase';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const session = supabase.auth.session();
    setUser(session?.user ?? null);
    setLoading(false);

    const { data: listener } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);

      if (session?.user && event === 'SIGNED_IN') {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        if (profile) {
          setUser(prev => ({ ...prev, ...profile }));
        }
      }
    });

    return () => { listener?.unsubscribe(); };
  }, []);

  const signUp = async (email, password, fullName, role) => {
    const { user: newUser, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;

    if (newUser) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert([{
          id: newUser.id,
          role,
          full_name: fullName,
          approved: role === 'admin'
        }]);
      if (profileError) throw profileError;
    }
    return newUser;
  };

  const signIn = async (email, password) => {
    const { user: authUser, error } = await supabase.auth.signIn({ email, password });
    if (error) throw error;

    if (authUser) {
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();
      if (profileError) throw profileError;

      if (!profile.approved) {
        await supabase.auth.signOut();
        throw new Error('Account not approved yet. Please wait for administrator approval.');
      }
      setUser({ ...authUser, ...profile });
    }
    return authUser;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
    router.push('/');
  };

  const value = { user, signUp, signIn, signOut, loading };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

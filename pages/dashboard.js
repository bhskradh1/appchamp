import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';

export default function DashboardRedirect() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) router.replace('/login');
    else {
      const target = user.role === 'admin' ? '/admin' : (user.role === 'teacher' ? '/teacher' : '/student');
      router.replace(target);
    }
  }, [user, loading, router]);

  return <div className="min-h-screen flex items-center justify-center">Redirecting...</div>;
}

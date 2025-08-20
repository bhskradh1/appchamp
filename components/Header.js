import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const { user, signOut } = useAuth();

  return (
    <header className="bg-blue-800 text-white shadow-md">
      <div className="container py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">Champion English School</Link>
        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="hover:text-blue-200">Home</Link>
          <Link href="/gallery" className="hover:text-blue-200">Gallery</Link>
          <Link href="/contact" className="hover:text-blue-200">Contact</Link>
        </nav>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link
                href={user.role === 'admin' ? '/admin' : user.role === 'teacher' ? '/teacher' : '/student'}
                className="hover:text-blue-200"
              >
                Dashboard
              </Link>
              <button onClick={signOut} className="bg-blue-700 hover:bg-blue-600 px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <div className="flex space-x-2">
              <Link href="/login" className="bg-blue-700 hover:bg-blue-600 px-3 py-1 rounded">Login</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

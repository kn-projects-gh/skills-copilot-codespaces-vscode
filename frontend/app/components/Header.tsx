'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Header() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('loggedIn') === 'true';
    setLoggedIn(isLoggedIn);
  }, []);

  if (!loggedIn) return null;

  const handleLogout = () => {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('analysisFilled');
    router.push('/login');
    window.location.reload();
  };

  const currentUser = localStorage.getItem('currentUser');

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-end">
      <div className="flex items-center space-x-4">
        <span className="text-gray-700">Welcome, {currentUser}</span>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ContactPage() {
  const router = useRouter();

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn) {
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6">Contact Experts</h1>
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Pathavan Advisory</h2>
          <p>Kalaiarasan Nedumaran</p>
          <p>+91 78456 30006</p>
          <p>pathavanadvisory@gmail.com</p>
        </div>
      </div>
    </div>
  );
}
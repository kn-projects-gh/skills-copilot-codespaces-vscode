'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Sidebar() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [analysisFilled, setAnalysisFilled] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('loggedIn') === 'true';
    const isAnalysisFilled = localStorage.getItem('analysisFilled') === 'true';
    setLoggedIn(isLoggedIn);
    setAnalysisFilled(isAnalysisFilled);
  }, []);

  if (!loggedIn) {
    return null; // Or redirect, but since layout, perhaps not
  }

  return (
    <aside className="w-64 bg-gray-800 text-white p-4">
      <div className="flex items-center mb-6">
        <img src="/intellipolicy-logo.png" alt="IntelliPolicy Logo" className="w-8 h-8 mr-2" />
        <h1 className="text-xl font-bold">IntelliPolicy</h1>
      </div>
      <nav className="space-y-4">
        <Link href="/" className={`block py-2 px-4 rounded hover:bg-gray-700 ${!analysisFilled ? 'pointer-events-none opacity-50' : ''}`}>
          Home Page
        </Link>
        <div>
          <Link href="/upload" className={`block py-2 px-4 rounded hover:bg-gray-700 ${!analysisFilled ? 'pointer-events-none opacity-50' : ''}`}>
            Insurance Document Upload
          </Link>
          <div className="ml-4 space-y-2">
            <Link href="/upload?tab=overall" className="block py-1 px-4 rounded hover:bg-gray-700 text-sm">
              Overall
            </Link>
            <Link href="/upload?tab=policy-details" className="block py-1 px-4 rounded hover:bg-gray-700 text-sm">
              Policy Details
            </Link>
            <Link href="/upload?tab=exclusions" className="block py-1 px-4 rounded hover:bg-gray-700 text-sm">
              Exclusions
            </Link>
            <Link href="/upload?tab=rating" className="block py-1 px-4 rounded hover:bg-gray-700 text-sm">
              Rating
            </Link>
            <Link href="/upload?tab=recommendations" className="block py-1 px-4 rounded hover:bg-gray-700 text-sm">
              Recommendations
            </Link>
            <Link href="/upload?tab=policy-deviation" className="block py-1 px-4 rounded hover:bg-gray-700 text-sm">
              Policy Deviation
            </Link>
          </div>
        </div>
        <Link href="/analysis" className="block py-2 px-4 rounded hover:bg-gray-700">
          Self Medical Analysis
        </Link>
        <Link href="/reminders" className="block py-2 px-4 rounded hover:bg-gray-700">
          Reminders
        </Link>
        <Link href="/contact" className="block py-2 px-4 rounded hover:bg-gray-700">
          Contact Experts
        </Link>
        <Link href="/about" className="block py-2 px-4 rounded hover:bg-gray-700">
          About Us
        </Link>
      </nav>
    </aside>
  );
}
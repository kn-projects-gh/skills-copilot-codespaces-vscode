'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AboutPage() {
  const router = useRouter();

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn) {
      router.push('/login');
    }
  }, [router]);

  const aboutText = `Pathavan Advisory is a leading consultancy firm specializing in insurance advisory services. With years of experience in the industry, we provide expert guidance on policy analysis, risk assessment, and financial planning. Our team of professionals is dedicated to helping clients make informed decisions about their insurance needs.

Kalaiarasan Nedumaran, the founder of Pathavan Advisory, brings extensive knowledge in insurance technology and AI-driven solutions. He has a passion for leveraging cutting-edge technology to simplify complex insurance processes and empower individuals with actionable insights.`;

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6">About Us</h1>
      <div className="whitespace-pre-line text-gray-700">
        {aboutText}
      </div>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Register() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    fatherName: '',
    email: '',
    username: '',
    mobile: '',
    dob: '',
    country: '',
    state: '',
    city: '',
    pincode: '',
    gender: '',
    physicallyChallenged: false,
    seniorCitizen: false,
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });

    if (name === 'dob') {
      const age = calculateAge(value);
      setFormData(prev => ({
        ...prev,
        seniorCitizen: age > 60,
      }));
    }
  };

  const calculateAge = (dob: string) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const age = calculateAge(formData.dob);
    if (age < 18) {
      setError('You must be at least 18 years old to register');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,14}$/;
    if (!passwordRegex.test(formData.password)) {
      setError('Password must be 8-14 characters, include at least one uppercase letter, one digit, and one special character');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[formData.username]) {
      setError('Username already exists');
      return;
    }

    // Save user data
    const userProfiles = JSON.parse(localStorage.getItem('userProfiles') || '{}');
    userProfiles[formData.username] = { ...formData, age };
    localStorage.setItem('userProfiles', JSON.stringify(userProfiles));

    // Save login
    users[formData.username] = formData.password;
    localStorage.setItem('users', JSON.stringify(users));

    router.push('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
      <div className="max-w-2xl w-full space-y-8">
        <div>
          <img src="/intellipolicy-logo.png" alt="IntelliPolicy Logo" className="w-16 h-16 mx-auto" />
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Register for IntelliPolicy</h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">First Name</label>
              <input
                name="firstName"
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.firstName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Last Name</label>
              <input
                name="lastName"
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Father Name</label>
              <input
                name="fatherName"
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.fatherName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input
                name="email"
                type="email"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Username</label>
              <input
                name="username"
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.username}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Mobile Phone</label>
              <input
                name="mobile"
                type="tel"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.mobile}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Date of Birth</label>
              <input
                name="dob"
                type="date"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.dob}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Country</label>
              <input
                name="country"
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.country}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">State</label>
              <input
                name="state"
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.state}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">City</label>
              <input
                name="city"
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.city}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Pincode</label>
              <input
                name="pincode"
                type="text"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.pincode}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Gender</label>
              <select
                name="gender"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium">Password</label>
              <input
                name="password"
                type="password"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Confirm Password</label>
              <input
                name="confirmPassword"
                type="password"
                required
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={formData.confirmPassword || ''}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="flex items-center">
            <input
              id="physicallyChallenged"
              name="physicallyChallenged"
              type="checkbox"
              className="h-4 w-4"
              checked={formData.physicallyChallenged}
              onChange={handleChange}
            />
            <label htmlFor="physicallyChallenged" className="ml-2 text-sm">Physically Challenged</label>
          </div>
          <div className="flex items-center">
            <input
              id="seniorCitizen"
              name="seniorCitizen"
              type="checkbox"
              className="h-4 w-4"
              checked={formData.seniorCitizen}
              disabled
            />
            <label htmlFor="seniorCitizen" className="ml-2 text-sm">Senior Citizen</label>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Register
            </button>
          </div>
          <div className="text-center">
            <Link href="/login" className="text-indigo-600 hover:text-indigo-500">
              Already have an account? Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
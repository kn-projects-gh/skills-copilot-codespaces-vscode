'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface FamilyMember {
  id: string;
  relation: string;
  firstName: string;
  lastName: string;
  fatherName: string;
  email: string;
  username: string;
  mobile: string;
  dob: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
  gender: string;
  physicallyChallenged: boolean;
  seniorCitizen: boolean;
  age: string;
  medicalHistory: string;
  lifestyle: string;
}

export default function Analysis() {
  const router = useRouter();
  const [family, setFamily] = useState<FamilyMember[]>([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn) {
      router.push('/login');
    } else {
      const currentUser = localStorage.getItem('currentUser');
      const userProfiles = JSON.parse(localStorage.getItem('userProfiles') || '{}');
      const profile = userProfiles[currentUser];
      if (profile) {
        setFamily([
          {
            id: 'self',
            relation: 'Self',
            firstName: profile.firstName || '',
            lastName: profile.lastName || '',
            fatherName: profile.fatherName || '',
            email: profile.email || '',
            username: profile.username || '',
            mobile: profile.mobile || '',
            dob: profile.dob || '',
            country: profile.country || '',
            state: profile.state || '',
            city: profile.city || '',
            pincode: profile.pincode || '',
            gender: profile.gender || '',
            physicallyChallenged: profile.physicallyChallenged || false,
            seniorCitizen: profile.seniorCitizen || false,
            age: profile.age?.toString() || '',
            medicalHistory: '',
            lifestyle: '',
          },
          {
            id: 'spouse',
            relation: 'Spouse',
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
            age: '',
            medicalHistory: '',
            lifestyle: '',
          },
          {
            id: 'father',
            relation: 'Father',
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
            age: '',
            medicalHistory: '',
            lifestyle: '',
          },
          {
            id: 'mother',
            relation: 'Mother',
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
            age: '',
            medicalHistory: '',
            lifestyle: '',
          },
          {
            id: 'children',
            relation: 'Children',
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
            age: '',
            medicalHistory: '',
            lifestyle: '',
          },
        ]);
      }
    }
  }, [router]);

  const handleChange = (id: string, field: keyof FamilyMember, value: string | boolean) => {
    setFamily(family.map(member => {
      if (member.id === id) {
        const updated = { ...member, [field]: value };
        if (field === 'dob' && typeof value === 'string') {
          const age = calculateAge(value);
          updated.seniorCitizen = age > 60;
          updated.age = age.toString();
        }
        return updated;
      }
      return member;
    }));
  };

  const handleSameAsMine = (id: string, checked: boolean) => {
    if (checked) {
      const self = family.find(m => m.relation === 'Self');
      if (self) {
        setFamily(family.map(member => member.id === id ? {
          ...member,
          country: self.country,
          state: self.state,
          city: self.city,
          pincode: self.pincode,
        } : member));
      }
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

  const addRelative = () => {
    const newId = `relative-${Date.now()}`;
    setFamily([...family, { id: newId, relation: 'Relative', age: '', medicalHistory: '', lifestyle: '' }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentUser = localStorage.getItem('currentUser');
    const familyData = JSON.parse(localStorage.getItem('familyData') || '{}');
    familyData[currentUser] = family;
    localStorage.setItem('familyData', JSON.stringify(familyData));
    localStorage.setItem('analysisFilled', 'true');
    alert('Family analysis saved!');
    router.push('/');
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Self Medical Analysis</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {family.map((member) => (
          <div key={member.id} className="border rounded-lg p-4 bg-white shadow">
            <h3 className="text-xl font-semibold mb-4">{member.relation}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">First Name</label>
                <input
                  type="text"
                  value={member.firstName}
                  onChange={(e) => handleChange(member.id, 'firstName', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                  readOnly={member.relation === 'Self'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Last Name</label>
                <input
                  type="text"
                  value={member.lastName}
                  onChange={(e) => handleChange(member.id, 'lastName', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                  readOnly={member.relation === 'Self'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Father Name</label>
                <input
                  type="text"
                  value={member.fatherName}
                  onChange={(e) => handleChange(member.id, 'fatherName', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                  readOnly={member.relation === 'Self'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  value={member.email}
                  onChange={(e) => handleChange(member.id, 'email', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                  readOnly={member.relation === 'Self'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Username</label>
                <input
                  type="text"
                  value={member.username}
                  onChange={(e) => handleChange(member.id, 'username', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                  readOnly={member.relation === 'Self'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Mobile Phone</label>
                <input
                  type="tel"
                  value={member.mobile}
                  onChange={(e) => handleChange(member.id, 'mobile', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                  readOnly={member.relation === 'Self'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Date of Birth</label>
                <input
                  type="date"
                  value={member.dob}
                  onChange={(e) => handleChange(member.id, 'dob', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                  readOnly={member.relation === 'Self'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Gender</label>
                <select
                  value={member.gender}
                  onChange={(e) => handleChange(member.id, 'gender', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                  disabled={member.relation === 'Self'}
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium">Country</label>
                <input
                  type="text"
                  value={member.country}
                  onChange={(e) => handleChange(member.id, 'country', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">State</label>
                <input
                  type="text"
                  value={member.state}
                  onChange={(e) => handleChange(member.id, 'state', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">City</label>
                <input
                  type="text"
                  value={member.city}
                  onChange={(e) => handleChange(member.id, 'city', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Pincode</label>
                <input
                  type="text"
                  value={member.pincode}
                  onChange={(e) => handleChange(member.id, 'pincode', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  required={member.relation === 'Self'}
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={member.physicallyChallenged}
                  onChange={(e) => handleChange(member.id, 'physicallyChallenged', e.target.checked)}
                  className="h-4 w-4"
                  disabled={member.relation === 'Self'}
                />
                <label className="ml-2 text-sm">Physically Challenged</label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={member.seniorCitizen}
                  disabled
                  className="h-4 w-4"
                />
                <label className="ml-2 text-sm">Senior Citizen</label>
              </div>
              {member.relation !== 'Self' && (
                <div className="flex items-center md:col-span-2">
                  <input
                    type="checkbox"
                    onChange={(e) => handleSameAsMine(member.id, e.target.checked)}
                    className="h-4 w-4"
                  />
                  <label className="ml-2 text-sm">Same as Mine (Address)</label>
                </div>
              )}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium">Medical History</label>
                <textarea
                  value={member.medicalHistory}
                  onChange={(e) => handleChange(member.id, 'medicalHistory', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  rows={3}
                  placeholder="Describe medical history..."
                  required={member.relation === 'Self'}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium">Lifestyle Habits</label>
                <textarea
                  value={member.lifestyle}
                  onChange={(e) => handleChange(member.id, 'lifestyle', e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  rows={3}
                  placeholder="Describe lifestyle (e.g., smoking, exercise)..."
                  required={member.relation === 'Self'}
                />
              </div>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={addRelative}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          + Add Relative
        </button>
        <div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
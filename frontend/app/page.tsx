'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface PolicyMember {
  name: string;
  relation: string;
  dob: string;
  age: number;
}

interface SavedAnalysis {
  id: number;
  policy_name: string;
  date: string;
  policy_number: string;
  start_date: string;
  end_date: string;
  insured_person: string;
  insured_members: PolicyMember[];
  policy_type: 'Health' | 'Life' | 'General';
  isFavorite: boolean;
  score: number;
  summary: string;
}

export default function Home() {
  const router = useRouter();
  const [savedAnalyses, setSavedAnalyses] = useState<SavedAnalysis[]>([]);
  const [filteredAnalyses, setFilteredAnalyses] = useState<SavedAnalysis[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn');
    const analysisFilled = localStorage.getItem('analysisFilled');
    if (!loggedIn) {
      router.push('/login');
    } else if (!analysisFilled) {
      router.push('/analysis');
    }
  }, [router]);

  useEffect(() => {
    const analyses = JSON.parse(localStorage.getItem('savedAnalyses') || '[]');
    const mappedAnalyses: SavedAnalysis[] = analyses.map((a: any) => ({
      id: a.id,
      policy_name: a.result?.policy_name || 'Unnamed Policy',
      date: a.date,
      policy_number: a.result?.policy_number || a.result?.policy_id || a.result?.document_id || a.result?.proposal_number || a.result?.proposal_id || 'N/A',
      start_date: a.result?.start_date || a.result?.coverage_start_date || a.result?.policy_start_date || 'N/A',
      end_date: a.result?.end_date || a.result?.expiry_date || a.result?.coverage_end_date || a.result?.policy_end_date || 'N/A',
      insured_person: a.result?.insured_person || a.result?.primary_insured || a.result?.covered_person || 'N/A',
      insured_members: a.result?.insured_members || a.result?.members || [],
      policy_type: a.result?.policy_type || 'General',
      isFavorite: a.isFavorite || false,
      score: a.result?.score || 0,
      summary: a.result?.summary || '',
    }));
    setSavedAnalyses(mappedAnalyses);
    setFilteredAnalyses(mappedAnalyses);
  }, []);

  // Filter and search effect
  useEffect(() => {
    let result = [...savedAnalyses];

    // Apply type filter
    if (activeFilter === 'favorites') {
      result = result.filter(a => a.isFavorite);
    } else if (activeFilter !== 'all') {
      result = result.filter(a => a.policy_type.toLowerCase() === activeFilter);
    }

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(a =>
        a.policy_name.toLowerCase().includes(query) ||
        a.insured_person.toLowerCase().includes(query) ||
        a.policy_number.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      const comparison = a.policy_name.localeCompare(b.policy_name);
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    setFilteredAnalyses(result);
  }, [savedAnalyses, searchQuery, activeFilter, sortOrder]);

  const toggleFavorite = (id: number) => {
    const updated = savedAnalyses.map(a =>
      a.id === id ? { ...a, isFavorite: !a.isFavorite } : a
    );
    setSavedAnalyses(updated);
    
    // Update localStorage
    const analyses = JSON.parse(localStorage.getItem('savedAnalyses') || '[]');
    const updatedAnalyses = analyses.map((a: any) =>
      a.id === id ? { ...a, isFavorite: !a.isFavorite } : a
    );
    localStorage.setItem('savedAnalyses', JSON.stringify(updatedAnalyses));
  };

  const deleteAnalysis = (id: number) => {
    if (confirm('Are you sure you want to delete this analysis?')) {
      const updated = savedAnalyses.filter(a => a.id !== id);
      setSavedAnalyses(updated);
      
      // Update localStorage
      const analyses = JSON.parse(localStorage.getItem('savedAnalyses') || '[]');
      const updatedAnalyses = analyses.filter((a: any) => a.id !== id);
      localStorage.setItem('savedAnalyses', JSON.stringify(updatedAnalyses));
    }
  };

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div>
      <div className="text-center mb-8">
        <img src="/intellipolicy-logo.png" alt="IntelliPolicy Logo" className="w-24 h-24 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900">IntelliPolicy</h1>
        <p className="text-lg text-gray-600 mt-2">AI-Powered Insurance Policy Document Analyzer</p>
      </div>

      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeFilter === 'all' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setActiveFilter('favorites')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
            activeFilter === 'favorites' 
              ? 'bg-yellow-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          Favorites
        </button>
        <button
          onClick={() => setActiveFilter('health')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeFilter === 'health' 
              ? 'bg-green-600 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Health
        </button>
        <button
          onClick={() => setActiveFilter('life')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeFilter === 'life' 
              ? 'bg-purple-600 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Life
        </button>
        <button
          onClick={() => setActiveFilter('general')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            activeFilter === 'general' 
              ? 'bg-orange-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          General
        </button>
        
        {/* Sort Button */}
        <button
          onClick={toggleSortOrder}
          className="px-4 py-2 rounded-full text-sm font-medium bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors flex items-center gap-1 ml-auto"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path d="M3 3a1 1 0 000 2h12a1 1 0 100-2H3zM3 7a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 11a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1z" />
          </svg>
          Sort {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by policy name or insured person..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
        </div>
      </div>

      {/* Saved Policies */}
      <section className="mb-8">
        <h3 className="text-xl font-semibold mb-4">Saved Analyses</h3>
        {filteredAnalyses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAnalyses.map((analysis) => (
              <div 
                key={analysis.id} 
                className="p-4 bg-white rounded-lg shadow cursor-pointer hover:shadow-lg transition-shadow relative"
                onClick={() => router.push(`/upload?id=${analysis.id}`)}
              >
                {/* Action Buttons */}
                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(analysis.id);
                    }}
                    className="p-1 hover:bg-gray-100 rounded"
                    title={analysis.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      className={`h-5 w-5 ${analysis.isFavorite ? 'text-yellow-500 fill-current' : 'text-gray-400'}`} 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteAnalysis(analysis.id);
                    }}
                    className="p-1 hover:bg-red-100 rounded text-red-500"
                    title="Delete analysis"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>

                {/* Policy Type Badge */}
                <div className={`inline-block px-2 py-1 rounded text-xs font-medium mb-2 ${
                  analysis.policy_type === 'Health' ? 'bg-green-100 text-green-800' :
                  analysis.policy_type === 'Life' ? 'bg-purple-100 text-purple-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {analysis.policy_type}
                </div>

                <h4 className="font-semibold text-lg mb-2">{analysis.policy_name}</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><span className="font-medium">Policy No:</span> {analysis.policy_number}</p>
                  <p><span className="font-medium">Period:</span> {analysis.start_date !== 'N/A' ? analysis.start_date : 'N/A'} to {analysis.end_date !== 'N/A' ? analysis.end_date : 'N/A'}</p>
                  <p><span className="font-medium">Insured:</span> {analysis.insured_person}</p>
                  <p><span className="font-medium">Score:</span> {analysis.score}/10</p>
                </div>

                {/* Members Table */}
                {analysis.insured_members && analysis.insured_members.length > 0 && (
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-xs font-medium text-gray-500 mb-1">Members:</p>
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="text-left text-gray-500">
                          <th className="pb-1">Name</th>
                          <th className="pb-1">Relation</th>
                          <th className="pb-1">Age</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analysis.insured_members.slice(0, 3).map((member, idx) => (
                          <tr key={idx} className="text-gray-600">
                            <td className="py-0.5">{member.name}</td>
                            <td className="py-0.5">{member.relation}</td>
                            <td className="py-0.5">{member.age}</td>
                          </tr>
                        ))}
                        {analysis.insured_members.length > 3 && (
                          <tr>
                            <td colSpan={3} className="text-xs text-gray-400 py-0.5">+{analysis.insured_members.length - 3} more</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Summary */}
                {analysis.summary && (
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-xs font-medium text-gray-500 mb-1">Summary:</p>
                    <p className="text-xs text-gray-600 line-clamp-2">{analysis.summary}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-500">
              {searchQuery || activeFilter !== 'all' 
                ? 'No analyses match your search criteria.' 
                : 'No analyses saved yet. Upload a policy document to get started.'}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import PolicyCharts from '../components/PolicyCharts';

interface PolicyMember {
  name: string;
  relation: string;
  dob: string;
  age: number;
}

interface AnalysisResult {
  text: string;
  policy_type: string;
  sum_insured: string;
  premium: string;
  tenure: string;
  risks: Array<{ type: string; description: string; severity: string }>;
  score: number;
  policy_name?: string;
  policy_number?: string;
  policy_id?: string;
  document_id?: string;
  proposal_number?: string;
  proposal_id?: string;
  start_date?: string;
  coverage_start_date?: string;
  policy_start_date?: string;
  end_date?: string;
  expiry_date?: string;
  coverage_end_date?: string;
  policy_end_date?: string;
  insured_person?: string;
  primary_insured?: string;
  covered_person?: string;
  insured_members?: PolicyMember[];
  members?: PolicyMember[];
  summary?: string;
}

export default function UploadPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('overall');
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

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
    setActiveTab(searchParams.get('tab') || 'overall');
    const id = searchParams.get('id');
    if (id) {
      const analyses = JSON.parse(localStorage.getItem('savedAnalyses') || '[]');
      const analysis = analyses.find((a: any) => a.id == id);
      if (analysis) {
        setResult(analysis.result);
      }
    }
  }, [searchParams]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResult(data.analysis);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-center mb-8">Upload Insurance Policy</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select PDF or Image</label>
              <label className="cursor-pointer bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 inline-block">
                Choose File
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </label>
              {file && <span className="ml-4 text-gray-600">{file.name}</span>}
            </div>
            <button
              type="submit"
              disabled={!file || loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Analyzing...' : 'Upload and Analyze'}
            </button>
          </form>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">Analysis Results</h2>
          
          <div className="flex space-x-4 mb-6 border-b">
            {['overall', 'policy-details', 'exclusions', 'rating', 'recommendations', 'policy-deviation'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2 px-4 ${activeTab === tab ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
              >
                {tab.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </button>
            ))}
          </div>

          <div>
            {!result ? (
              <p className="text-gray-600">Upload a document to see the analysis results.</p>
            ) : (
              <>
                {activeTab === 'overall' && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Overall Summary</h3>
                    
                    {/* Quick Visual Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-blue-600">{result.score || 0}</p>
                        <p className="text-xs text-gray-600">Score /10</p>
                      </div>
                      <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-green-600">{result.sum_insured || 'N/A'}</p>
                        <p className="text-xs text-gray-600">Sum Insured</p>
                      </div>
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-purple-600">{result.premium || 'N/A'}</p>
                        <p className="text-xs text-gray-600">Premium</p>
                      </div>
                      <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-orange-600">{result.tenure || 'N/A'}</p>
                        <p className="text-xs text-gray-600">Tenure</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <p><strong>Policy Name:</strong> {result.policy_name || 'N/A'}</p>
                        <p><strong>Policy Number:</strong> {result.policy_number || result.policy_id || result.document_id || result.proposal_number || result.proposal_id || 'N/A'}</p>
                        <p><strong>Start Date:</strong> {result.start_date || result.coverage_start_date || result.policy_start_date || 'N/A'}</p>
                        <p><strong>End Date:</strong> {result.end_date || result.expiry_date || result.coverage_end_date || result.policy_end_date || 'N/A'}</p>
                      </div>
                      <div>
                        <p><strong>Insured Person:</strong> {result.insured_person || result.primary_insured || result.covered_person || 'N/A'}</p>
                        <p><strong>Policy Type:</strong> <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                          result.policy_type === 'Health' ? 'bg-green-100 text-green-800' :
                          result.policy_type === 'Life' ? 'bg-purple-100 text-purple-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>{result.policy_type || 'N/A'}</span></p>
                        <p><strong>Sum Insured:</strong> {result.sum_insured || 'N/A'}</p>
                        <p><strong>Premium:</strong> {result.premium || 'N/A'}</p>
                      </div>
                    </div>
                    
                    {/* Members Table */}
                    {(result.insured_members?.length > 0 || result.members?.length > 0) && (
                      <div className="mt-4">
                        <h4 className="text-md font-semibold mb-2">Member Details</h4>
                        <div className="overflow-x-auto">
                          <table className="min-w-full border border-gray-200">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 border-b">Name</th>
                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 border-b">Relation</th>
                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 border-b">Date of Birth</th>
                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 border-b">Age</th>
                              </tr>
                            </thead>
                            <tbody>
                              {(result.insured_members || result.members || []).map((member, idx) => (
                                <tr key={idx} className="border-b">
                                  <td className="px-4 py-2 text-sm text-gray-700">{member.name}</td>
                                  <td className="px-4 py-2 text-sm text-gray-700">{member.relation}</td>
                                  <td className="px-4 py-2 text-sm text-gray-700">{member.dob || 'N/A'}</td>
                                  <td className="px-4 py-2 text-sm text-gray-700">{member.age}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    
                    {/* Summary */}
                    {result.summary && (
                      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                        <h4 className="text-md font-semibold mb-2">Summary</h4>
                        <ul className="list-disc pl-5 space-y-1">
                          {result.summary.split('\n').filter((s: string) => s.trim()).map((item: string, idx: number) => (
                            <li key={idx} className="text-sm text-gray-700">{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    <p className="mt-4">{result.text}</p>
                  </div>
                )}
                {activeTab === 'policy-details' && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Policy Details</h3>
                    <PolicyCharts result={result} />
                  </div>
                )}
                {activeTab === 'exclusions' && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Exclusions</h3>
                    {result.risks.length > 0 ? (
                      <ul>
                        {result.risks.map((risk, index) => (
                          <li key={index} className="mb-2">
                            <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                              risk.severity === 'High' ? 'bg-red-100 text-red-800' :
                              risk.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {risk.severity}
                            </span>
                            <p className="mt-1">{risk.description}</p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>No exclusions detected.</p>
                    )}
                  </div>
                )}
                {activeTab === 'rating' && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Policy Rating</h3>
                    <PolicyCharts result={result} />
                  </div>
                )}
                {activeTab === 'recommendations' && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Recommendations</h3>
                    <p>Based on the analysis, consider increasing coverage or adding riders.</p>
                  </div>
                )}
                {activeTab === 'policy-deviation' && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Policy Deviation</h3>
                    <p>No deviations detected from standard policies.</p>
                  </div>
                )}
              </>
            )}
          </div>
          {result && (
            <div className="mt-6">
              <button
                onClick={() => {
                  const policyName = prompt('Please enter a name for this policy analysis:');
                  if (policyName === null) return; // User cancelled
                  
                  const finalName = policyName.trim() || 'Unnamed Policy';
                  const savedAnalyses = JSON.parse(localStorage.getItem('savedAnalyses') || '[]');
                  savedAnalyses.push({ 
                    id: Date.now(), 
                    result: { ...result, policy_name: finalName }, 
                    date: new Date().toISOString(),
                    isFavorite: false
                  });
                  localStorage.setItem('savedAnalyses', JSON.stringify(savedAnalyses));
                  alert('Analysis saved successfully!');
                }}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Save Analysis
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
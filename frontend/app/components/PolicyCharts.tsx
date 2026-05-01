'use client';

import { useEffect, useRef } from 'react';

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
  start_date?: string;
  end_date?: string;
  expiry_date?: string;
  insured_person?: string;
  insured_members?: PolicyMember[];
  summary?: string;
}

interface PolicyChartsProps {
  result: AnalysisResult;
}

// Score Gauge Chart Component
function ScoreGauge({ score }: { score: number }) {
  const percentage = score * 10;
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (percentage / 100) * circumference;
  
  const getColor = () => {
    if (score >= 8) return '#10B981'; // Green
    if (score >= 6) return '#F59E0B'; // Yellow
    return '#EF4444'; // Red
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={getColor()}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold" style={{ color: getColor() }}>{score}</span>
        </div>
      </div>
      <span className="text-sm font-medium text-gray-600 mt-2">Policy Score</span>
      <span className="text-xs text-gray-400">out of 10</span>
    </div>
  );
}

// Coverage Timeline Component
function CoverageTimeline({ startDate, endDate }: { startDate: string; endDate: string }) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();
  
  const totalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const daysRemaining = Math.floor((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  const progressPercent = Math.min(100, Math.max(0, (daysPassed / totalDays) * 100));
  
  const formatDate = (date: Date) => date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="p-4 bg-white rounded-lg border border-gray-200">
      <h4 className="text-sm font-semibold text-gray-700 mb-4">Policy Coverage Timeline</h4>
      
      {/* Timeline Bar */}
      <div className="relative h-8 bg-gray-100 rounded-full overflow-hidden">
        <div 
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
        <div 
          className="absolute top-0 h-full w-1 bg-blue-600"
          style={{ left: `${progressPercent}%` }}
        />
      </div>
      
      {/* Date Labels */}
      <div className="flex justify-between mt-2 text-xs">
        <span className="text-gray-600">{formatDate(start)}</span>
        <span className="text-gray-600">{formatDate(end)}</span>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mt-4 text-center">
        <div className="p-2 bg-green-50 rounded-lg">
          <p className="text-lg font-bold text-green-600">{daysPassed}</p>
          <p className="text-xs text-gray-500">Days Passed</p>
        </div>
        <div className="p-2 bg-blue-50 rounded-lg">
          <p className="text-lg font-bold text-blue-600">{totalDays}</p>
          <p className="text-xs text-gray-500">Total Days</p>
        </div>
        <div className="p-2 bg-orange-50 rounded-lg">
          <p className="text-lg font-bold text-orange-600">{Math.max(0, daysRemaining)}</p>
          <p className="text-xs text-gray-500">Remaining</p>
        </div>
      </div>
    </div>
  );
}

// Premium vs Sum Insured Bar Chart
function PremiumChart({ premium, sumInsured }: { premium: string; sumInsured: string }) {
  // Parse values (remove non-numeric characters)
  const parseValue = (val: string) => {
    const num = val.replace(/[^0-9.]/g, '');
    return parseFloat(num) || 0;
  };
  
  const premiumValue = parseValue(premium);
  const sumValue = parseValue(sumInsured);
  
  // Normalize for display (max bar width = 100%)
  const maxVal = Math.max(premiumValue, sumValue);
  const premiumWidth = maxVal > 0 ? (premiumValue / maxVal) * 100 : 0;
  const sumWidth = maxVal > 0 ? (sumValue / maxVal) * 100 : 0;

  return (
    <div className="p-4 bg-white rounded-lg border border-gray-200">
      <h4 className="text-sm font-semibold text-gray-700 mb-4">Premium vs Sum Insured</h4>
      
      {/* Sum Insured Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Sum Insured</span>
          <span className="font-semibold text-gray-800">₹{sumInsured}</span>
        </div>
        <div className="h-6 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-700"
            style={{ width: `${sumWidth}%` }}
          />
        </div>
      </div>
      
      {/* Premium Bar */}
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Annual Premium</span>
          <span className="font-semibold text-gray-800">₹{premium}</span>
        </div>
        <div className="h-6 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-full transition-all duration-700"
            style={{ width: `${premiumWidth}%` }}
          />
        </div>
      </div>
      
      {/* Value Ratio */}
      <div className="mt-4 pt-4 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-500">Coverage Ratio</p>
        <p className="text-xl font-bold text-gray-800">
          {sumValue > 0 && premiumValue > 0 ? `1:${Math.round(sumValue / premiumValue)}` : 'N/A'}
        </p>
        <p className="text-xs text-gray-400">Sum Insured per ₹1 Premium</p>
      </div>
    </div>
  );
}

// Risk Severity Pie Chart
function RiskChart({ risks }: { risks: Array<{ type: string; description: string; severity: string }> }) {
  const severityCounts = risks.reduce((acc, risk) => {
    acc[risk.severity] = (acc[risk.severity] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const total = risks.length || 1;
  const highCount = severityCounts['High'] || 0;
  const mediumCount = severityCounts['Medium'] || 0;
  const lowCount = severityCounts['Low'] || 0;
  
  const highPercent = (highCount / total) * 100;
  const mediumPercent = (mediumCount / total) * 100;
  const lowPercent = (lowCount / total) * 100;
  
  // Calculate angles for pie chart
  let currentAngle = 0;
  const getSegment = (percent: number, color: string) => {
    const angle = (percent / 100) * 360;
    const startAngle = currentAngle;
    currentAngle += angle;
    return { percent, color, startAngle, angle };
  };
  
  const segments = [
    ...(highCount > 0 ? [getSegment(highPercent, '#EF4444')] : []),
    ...(mediumCount > 0 ? [getSegment(mediumPercent, '#F59E0B')] : []),
    ...(lowCount > 0 ? [getSegment(lowPercent, '#10B981')] : []),
  ];

  return (
    <div className="p-4 bg-white rounded-lg border border-gray-200">
      <h4 className="text-sm font-semibold text-gray-700 mb-4">Risk & Exclusions Analysis</h4>
      
      {/* Pie Chart */}
      <div className="flex justify-center mb-4">
        <div className="relative w-32 h-32">
          <svg viewBox="0 0 100 100" className="transform -rotate-90">
            {segments.map((seg, idx) => {
              const radius = 45;
              const circumference = 2 * Math.PI * radius;
              const strokeDasharray = (seg.percent / 100) * circumference;
              const strokeDashoffset = -((seg.startAngle / 360) * circumference);
              
              return (
                <circle
                  key={idx}
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="20"
                  strokeDasharray={`${strokeDasharray} ${circumference - strokeDasharray}`}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-1000"
                />
              );
            })}
            <circle cx="50" cy="50" r="30" fill="white" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-gray-700">{risks.length}</span>
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-sm text-gray-600">High Risk</span>
          </div>
          <span className="text-sm font-semibold text-gray-800">{highCount} ({highPercent.toFixed(0)}%)</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-sm text-gray-600">Medium Risk</span>
          </div>
          <span className="text-sm font-semibold text-gray-800">{mediumCount} ({mediumPercent.toFixed(0)}%)</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-sm text-gray-600">Low Risk</span>
          </div>
          <span className="text-sm font-semibold text-gray-800">{lowCount} ({lowPercent.toFixed(0)}%)</span>
        </div>
      </div>
    </div>
  );
}

// Member Age Distribution Chart
function MemberAgeChart({ members }: { members: PolicyMember[] }) {
  if (!members || members.length === 0) {
    return (
      <div className="p-4 bg-white rounded-lg border border-gray-200">
        <h4 className="text-sm font-semibold text-gray-700 mb-4">Family Member Ages</h4>
        <p className="text-sm text-gray-500 text-center py-4">No member data available</p>
      </div>
    );
  }
  
  const maxAge = Math.max(...members.map(m => m.age), 1);
  
  return (
    <div className="p-4 bg-white rounded-lg border border-gray-200">
      <h4 className="text-sm font-semibold text-gray-700 mb-4">Family Member Ages</h4>
      
      <div className="space-y-3">
        {members.map((member, idx) => {
          const barWidth = (member.age / maxAge) * 100;
          const getColor = () => {
            if (member.age < 18) return '#3B82F6'; // Blue - child
            if (member.age < 45) return '#10B981'; // Green - adult
            if (member.age < 60) return '#F59E0B'; // Yellow - senior
            return '#EF4444'; // Red - elderly
          };
          
          return (
            <div key={idx}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">{member.name}</span>
                <span className="font-semibold text-gray-800">{member.age} years</span>
              </div>
              <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${barWidth}%`, backgroundColor: getColor() }}
                />
              </div>
              <span className="text-xs text-gray-400">{member.relation}</span>
            </div>
          );
        })}
      </div>
      
      {/* Age Group Summary */}
      <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-2 text-center">
        <div>
          <p className="text-xs text-gray-500">Adults (18-45)</p>
          <p className="text-lg font-bold text-green-600">
            {members.filter(m => m.age >= 18 && m.age < 45).length}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Seniors (45+)</p>
          <p className="text-lg font-bold text-orange-600">
            {members.filter(m => m.age >= 45).length}
          </p>
        </div>
      </div>
    </div>
  );
}

// Policy Type Badge with Icon
function PolicyTypeCard({ policyType }: { policyType: string }) {
  const getConfig = () => {
    switch (policyType?.toLowerCase()) {
      case 'health':
        return { icon: '🏥', color: 'bg-green-100 text-green-800', bg: 'from-green-400 to-green-600' };
      case 'life':
        return { icon: '👤', color: 'bg-purple-100 text-purple-800', bg: 'from-purple-400 to-purple-600' };
      case 'general':
        return { icon: '🛡️', color: 'bg-orange-100 text-orange-800', bg: 'from-orange-400 to-orange-600' };
      default:
        return { icon: '📋', color: 'bg-gray-100 text-gray-800', bg: 'from-gray-400 to-gray-600' };
    }
  };
  
  const config = getConfig();
  
  return (
    <div className={`p-4 rounded-lg ${config.color}`}>
      <div className="flex items-center gap-3">
        <span className="text-3xl">{config.icon}</span>
        <div>
          <p className="text-xs opacity-70">Policy Type</p>
          <p className="text-lg font-bold">{policyType || 'General'}</p>
        </div>
      </div>
    </div>
  );
}

// Tenure Card
function TenureCard({ tenure }: { tenure: string }) {
  const years = parseInt(tenure?.replace(/[^0-9]/g, '') || '1');
  
  return (
    <div className="p-4 bg-white rounded-lg border border-gray-200">
      <h4 className="text-sm font-semibold text-gray-700 mb-4">Policy Tenure</h4>
      
      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: Math.min(years, 5) }).map((_, idx) => (
          <div
            key={idx}
            className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold ${
              idx < years ? 'bg-blue-500' : 'bg-gray-200'
            }`}
          >
            {idx + 1}
          </div>
        ))}
      </div>
      <p className="text-center text-sm text-gray-600 mt-2">{tenure}</p>
    </div>
  );
}

// Main Policy Charts Component
export default function PolicyCharts({ result }: PolicyChartsProps) {
  const startDate = result.start_date || result.coverage_start_date || result.policy_start_date || '';
  const endDate = result.end_date || result.expiry_date || result.coverage_end_date || result.policy_end_date || '';
  const members = result.insured_members || result.members || [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Score Gauge */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 flex justify-center">
        <ScoreGauge score={result.score || 0} />
      </div>
      
      {/* Policy Type */}
      <div className="col-span-1">
        <PolicyTypeCard policyType={result.policy_type} />
      </div>
      
      {/* Tenure */}
      <div className="col-span-1">
        <TenureCard tenure={result.tenure || '1 year'} />
      </div>
      
      {/* Coverage Timeline */}
      {startDate && endDate && (
        <div className="col-span-1 md:col-span-2">
          <CoverageTimeline startDate={startDate} endDate={endDate} />
        </div>
      )}
      
      {/* Premium vs Sum Insured */}
      <div className="col-span-1">
        <PremiumChart 
          premium={result.premium || '0'} 
          sumInsured={result.sum_insured || '0'} 
        />
      </div>
      
      {/* Risk Analysis */}
      <div className="col-span-1">
        <RiskChart risks={result.risks || []} />
      </div>
      
      {/* Member Ages */}
      <div className="col-span-1 md:col-span-2">
        <MemberAgeChart members={members} />
      </div>
    </div>
  );
}
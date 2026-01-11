'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Check, 
  Clock, 
  AlertCircle, 
  RefreshCw, 
  Trash2,
  ExternalLink,
  Download
} from 'lucide-react';
import ProgressBar from '@/components/ProgressBar';
import { getCase, clearCase, updateSubmission } from '@/lib/storage';
import platformDataJson from '@/data/platforms.json';
import { Case, Submission, PlatformData } from '@/lib/types';

const platformData = platformDataJson as PlatformData;

type SubmissionStatus = Submission['status'];

const statusConfig: Record<SubmissionStatus, { label: string; color: string; icon: typeof Clock }> = {
  pending: { label: 'Not submitted', color: 'text-gray-400 bg-gray-100', icon: Clock },
  submitted: { label: 'Submitted', color: 'text-amber-600 bg-amber-50', icon: RefreshCw },
  responded: { label: 'Response received', color: 'text-blue-600 bg-blue-50', icon: AlertCircle },
  resolved: { label: 'Resolved', color: 'text-calm-600 bg-calm-50', icon: Check },
};

export default function TrackerPage() {
  const router = useRouter();
  const [caseData, setCaseData] = useState<Case | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    const existing = getCase();
    if (!existing) {
      router.push('/');
      return;
    }
    setCaseData(existing);
  }, [router]);

  const handleStatusChange = (platformId: string, status: SubmissionStatus) => {
    const updated = updateSubmission(platformId, { status });
    setCaseData(updated);
  };

  const handleClearAll = () => {
    clearCase();
    router.push('/');
  };

  const getSubmission = (platformId: string): Submission | undefined => {
    return caseData?.submissions.find(s => s.platformId === platformId);
  };

  const getPlatformDetails = (platformId: string) => {
    return platformData.platforms.find(p => p.id === platformId);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Not yet';
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const exportData = () => {
    if (!caseData) return;
    
    const exportContent = {
      exportedAt: new Date().toISOString(),
      case: {
        createdAt: caseData.createdAt,
        contentUrls: caseData.contentUrls,
        platforms: caseData.selectedPlatforms.map(id => {
          const platform = getPlatformDetails(id);
          const submission = getSubmission(id);
          return {
            name: platform?.name,
            status: submission?.status || 'pending',
            submittedAt: submission?.dateSubmitted,
          };
        }),
      },
    };

    const blob = new Blob([JSON.stringify(exportContent, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `takedown-tracker-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!caseData) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-calm-100 rounded w-1/3 mx-auto mb-8" />
          <div className="card h-64" />
        </div>
      </div>
    );
  }

  const stats = {
    total: caseData.selectedPlatforms.length,
    submitted: caseData.submissions.filter(s => s.status !== 'pending').length,
    resolved: caseData.submissions.filter(s => s.status === 'resolved').length,
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <ProgressBar currentStep="tracker" />

      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Track Progress</h1>
        <p className="text-gray-600">
          Monitor the status of your takedown requests.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="card text-center py-4">
          <div className="text-2xl font-semibold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-500">Platforms</div>
        </div>
        <div className="card text-center py-4">
          <div className="text-2xl font-semibold text-amber-600">{stats.submitted}</div>
          <div className="text-sm text-gray-500">Submitted</div>
        </div>
        <div className="card text-center py-4">
          <div className="text-2xl font-semibold text-calm-600">{stats.resolved}</div>
          <div className="text-sm text-gray-500">Resolved</div>
        </div>
      </div>

      {/* Platform list */}
      <div className="card mb-8">
        <h2 className="font-medium text-gray-900 mb-4">Submissions</h2>
        <div className="divide-y divide-gray-100">
          {caseData.selectedPlatforms.map(platformId => {
            const platform = getPlatformDetails(platformId);
            const submission = getSubmission(platformId);
            const status = submission?.status || 'pending';
            const config = statusConfig[status];
            const StatusIcon = config.icon;

            if (!platform) return null;

            return (
              <div key={platformId} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.color}`}>
                      <StatusIcon className="w-3 h-3" />
                      {config.label}
                    </span>
                    <span className="font-medium text-gray-900">{platform.name}</span>
                  </div>
                  <a
                    href={platform.reportingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-calm-600 hover:text-calm-700"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {submission?.dateSubmitted 
                      ? `Submitted ${formatDate(submission.dateSubmitted)}`
                      : 'Not yet submitted'
                    }
                  </span>

                  {/* Status selector */}
                  <select
                    value={status}
                    onChange={(e) => handleStatusChange(platformId, e.target.value as SubmissionStatus)}
                    className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-calm-100 focus:border-calm-400"
                  >
                    <option value="pending">Not submitted</option>
                    <option value="submitted">Submitted</option>
                    <option value="responded">Response received</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="card mb-8">
        <h2 className="font-medium text-gray-900 mb-4">Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/review" className="btn btn-secondary text-sm">
            <ArrowLeft className="w-4 h-4" />
            Back to requests
          </Link>
          <button onClick={exportData} className="btn btn-secondary text-sm">
            <Download className="w-4 h-4" />
            Export data
          </button>
          <button 
            onClick={() => setShowClearConfirm(true)}
            className="btn btn-ghost text-sm text-red-600 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
            Clear all data
          </button>
        </div>
      </div>

      {/* Clear confirmation modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="card max-w-md w-full">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Clear all data?</h2>
            <p className="text-gray-600 mb-6">
              This will permanently delete all your information from this browser. 
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setShowClearConfirm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={handleClearAll}
                className="btn bg-red-600 text-white hover:bg-red-700"
              >
                Clear data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Resources reminder */}
      <div className="card bg-calm-50 border-calm-200">
        <h2 className="font-medium text-gray-900 mb-2">Need more support?</h2>
        <p className="text-sm text-gray-600 mb-3">
          If you need additional help, these organisations offer support, crisis helplines, and legal guidance:
        </p>
        <div className="flex flex-wrap gap-2">
          {platformData.resources.map(resource => (
            <a
              key={resource.name}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-calm-700 hover:text-calm-800 hover:underline"
            >
              {resource.name}
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

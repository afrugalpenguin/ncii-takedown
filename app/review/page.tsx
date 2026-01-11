'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Copy, ExternalLink, Check, Mail } from 'lucide-react';
import ProgressBar from '@/components/ProgressBar';
import { getCase, markAsSubmitted } from '@/lib/storage';
import { generateRequestBody, generateEmailLink, copyToClipboard } from '@/lib/templates';
import platformDataJson from '@/data/platforms.json';
import { Platform, Case, PlatformData } from '@/lib/types';

const platformData = platformDataJson as PlatformData;

export default function ReviewPage() {
  const router = useRouter();
  const [caseData, setCaseData] = useState<Case | null>(null);
  const [expandedPlatform, setExpandedPlatform] = useState<string | null>(null);
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});
  const [submittedPlatforms, setSubmittedPlatforms] = useState<string[]>([]);

  useEffect(() => {
    const existing = getCase();
    if (!existing || existing.selectedPlatforms.length === 0) {
      router.push('/platforms');
      return;
    }
    setCaseData(existing);
    setSubmittedPlatforms(
      existing.submissions
        .filter(s => s.status === 'submitted')
        .map(s => s.platformId)
    );
    // Expand first platform by default
    if (existing.selectedPlatforms.length > 0) {
      setExpandedPlatform(existing.selectedPlatforms[0]);
    }
  }, [router]);

  const handleCopy = async (platformId: string, text: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedStates(prev => ({ ...prev, [platformId]: true }));
      setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [platformId]: false }));
      }, 2000);
    }
  };

  const handleMarkSubmitted = (platformId: string) => {
    markAsSubmitted(platformId);
    setSubmittedPlatforms(prev => [...prev, platformId]);
  };

  const getSelectedPlatforms = (): Platform[] => {
    if (!caseData) return [];
    return platformData.platforms.filter(p => 
      caseData.selectedPlatforms.includes(p.id)
    );
  };

  const allSubmitted = caseData && 
    caseData.selectedPlatforms.every(id => submittedPlatforms.includes(id));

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

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <ProgressBar currentStep="review" />

      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Review & Submit</h1>
        <p className="text-gray-600">
          Review each request, then submit it to the platform.
        </p>
      </div>

      {/* Progress summary */}
      <div className="card mb-6 bg-calm-50 border-calm-200">
        <div className="flex items-center justify-between">
          <span className="text-calm-700">
            {submittedPlatforms.length} of {caseData.selectedPlatforms.length} requests submitted
          </span>
          <div className="w-32 h-2 bg-calm-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-calm-500 transition-all duration-500"
              style={{ 
                width: `${(submittedPlatforms.length / caseData.selectedPlatforms.length) * 100}%` 
              }}
            />
          </div>
        </div>
      </div>

      {/* Platform requests */}
      <div className="space-y-4 mb-8">
        {getSelectedPlatforms().map((platform) => {
          const isExpanded = expandedPlatform === platform.id;
          const isSubmitted = submittedPlatforms.includes(platform.id);
          const requestBody = generateRequestBody(platform, caseData);
          const isCopied = copiedStates[platform.id];

          return (
            <div key={platform.id} className="card">
              {/* Header */}
              <button
                onClick={() => setExpandedPlatform(isExpanded ? null : platform.id)}
                className="w-full flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  {isSubmitted ? (
                    <div className="w-6 h-6 rounded-full bg-calm-500 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-gray-300" />
                  )}
                  <span className={`font-medium ${isSubmitted ? 'text-calm-700' : 'text-gray-900'}`}>
                    {platform.name}
                  </span>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Expanded content */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  {/* Request preview */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Request content
                    </label>
                    <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 font-mono whitespace-pre-wrap max-h-64 overflow-y-auto">
                      {requestBody}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => handleCopy(platform.id, requestBody)}
                      className="btn btn-secondary text-sm"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy text
                        </>
                      )}
                    </button>

                    {platform.method === 'email' ? (
                      <a
                        href={generateEmailLink(platform, caseData)}
                        className="btn btn-secondary text-sm"
                      >
                        <Mail className="w-4 h-4" />
                        Open email
                      </a>
                    ) : (
                      <a
                        href={platform.reportingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Open report form
                      </a>
                    )}

                    {!isSubmitted && (
                      <button
                        onClick={() => handleMarkSubmitted(platform.id)}
                        className="btn btn-primary text-sm"
                      >
                        <Check className="w-4 h-4" />
                        Mark as submitted
                      </button>
                    )}
                  </div>

                  {/* Notes */}
                  <p className="mt-4 text-xs text-gray-500">
                    {platform.notes}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="card">
        <div className="flex justify-between">
          <Link href="/platforms" className="btn btn-ghost">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <Link 
            href="/tracker"
            className={`btn ${allSubmitted ? 'btn-primary' : 'btn-secondary'}`}
          >
            {allSubmitted ? 'View Tracker' : 'Continue to Tracker'}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

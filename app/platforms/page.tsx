'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Clock, ExternalLink } from 'lucide-react';
import ProgressBar from '@/components/ProgressBar';
import { getCase, saveCase } from '@/lib/storage';
import platformDataJson from '@/data/platforms.json';
import { PlatformData } from '@/lib/types';

const platformData = platformDataJson as PlatformData;

export default function PlatformsPage() {
  const router = useRouter();
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const existing = getCase();
    if (existing?.selectedPlatforms) {
      setSelectedPlatforms(existing.selectedPlatforms);
    }
    setLoaded(true);
  }, []);

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const selectAll = () => {
    setSelectedPlatforms(platformData.platforms.map(p => p.id));
  };

  const clearAll = () => {
    setSelectedPlatforms([]);
  };

  const handleContinue = () => {
    saveCase({ selectedPlatforms });
    router.push('/review');
  };

  if (!loaded) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-calm-100 rounded w-1/3 mx-auto mb-8" />
          <div className="grid gap-4 sm:grid-cols-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-32 bg-calm-100 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <ProgressBar currentStep="platforms" />

      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Select Platforms</h1>
        <p className="text-gray-600">
          Choose which platforms you want to send takedown requests to.
        </p>
      </div>

      {/* Quick actions */}
      <div className="flex justify-end gap-3 mb-4">
        <button onClick={selectAll} className="text-sm text-calm-600 hover:text-calm-700">
          Select all
        </button>
        <span className="text-gray-300">|</span>
        <button onClick={clearAll} className="text-sm text-calm-600 hover:text-calm-700">
          Clear all
        </button>
      </div>

      {/* Platform grid */}
      <div className="grid gap-4 sm:grid-cols-2 mb-8">
        {platformData.platforms.map((platform) => {
          const isSelected = selectedPlatforms.includes(platform.id);
          return (
            <button
              key={platform.id}
              onClick={() => togglePlatform(platform.id)}
              className={`
                card text-left transition-all duration-200
                ${isSelected
                  ? 'ring-2 ring-calm-500 border-calm-500 bg-calm-50'
                  : 'hover:border-calm-300'
                }
              `}
            >
              <div className="flex items-start gap-4">
                <div className={`
                  w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5
                  transition-all duration-200
                  ${isSelected
                    ? 'bg-calm-500 border-calm-500'
                    : 'border-gray-300'
                  }
                `}>
                  {isSelected && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900">{platform.name}</h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {platform.estimatedResponseDays} days
                    </span>
                    <span className="capitalize">{platform.method}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                    {platform.notes}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected count */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-calm-100 text-calm-700 text-sm font-medium">
          {selectedPlatforms.length} platform{selectedPlatforms.length !== 1 ? 's' : ''} selected
        </span>
      </div>

      {/* Navigation */}
      <div className="card">
        <div className="flex justify-between">
          <Link href="/details" className="btn btn-ghost">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <button
            onClick={handleContinue}
            disabled={selectedPlatforms.length === 0}
            className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react';
import ProgressBar from '@/components/ProgressBar';
import { getCase, saveCase } from '@/lib/storage';

export default function DetailsPage() {
  const router = useRouter();
  const [victimName, setVictimName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contentUrls, setContentUrls] = useState<string[]>(['']);
  const [description, setDescription] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const existing = getCase();
    if (existing) {
      setVictimName(existing.victimName);
      setContactEmail(existing.contactEmail);
      setContentUrls(existing.contentUrls.length > 0 ? existing.contentUrls : ['']);
      setDescription(existing.description);
    }
    setLoaded(true);
  }, []);

  const addUrlField = () => {
    setContentUrls([...contentUrls, '']);
  };

  const removeUrlField = (index: number) => {
    if (contentUrls.length > 1) {
      setContentUrls(contentUrls.filter((_, i) => i !== index));
    }
  };

  const updateUrl = (index: number, value: string) => {
    const updated = [...contentUrls];
    updated[index] = value;
    setContentUrls(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Filter out empty URLs
    const filteredUrls = contentUrls.filter(url => url.trim() !== '');
    
    saveCase({
      victimName,
      contactEmail,
      contentUrls: filteredUrls,
      description,
    });

    router.push('/platforms');
  };

  const isValid = victimName.trim() && contactEmail.trim() && contentUrls.some(url => url.trim());

  if (!loaded) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-calm-100 rounded w-1/3 mx-auto mb-8" />
          <div className="card space-y-4">
            <div className="h-4 bg-calm-100 rounded w-1/4" />
            <div className="h-12 bg-calm-100 rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <ProgressBar currentStep="details" />

      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Your Details</h1>
        <p className="text-gray-600">
          This information will be used to generate your takedown requests.
          It never leaves your browser.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card">
        <div className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Your name
            </label>
            <input
              type="text"
              id="name"
              value={victimName}
              onChange={(e) => setVictimName(e.target.value)}
              placeholder="As you'd like to be addressed in requests"
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              This can be your legal name or a pseudonym
            </p>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Contact email
            </label>
            <input
              type="email"
              id="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="Where platforms can respond to you"
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              Consider using a dedicated email address for privacy
            </p>
          </div>

          {/* URLs */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Content URLs
            </label>
            <p className="text-xs text-gray-500 mb-3">
              Add links to the content you want removed. Include as many as needed.
            </p>
            <div className="space-y-3">
              {contentUrls.map((url, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => updateUrl(index, e.target.value)}
                    placeholder="https://..."
                    className="flex-1"
                  />
                  {contentUrls.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeUrlField(index)}
                      className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      aria-label="Remove URL"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addUrlField}
              className="mt-3 flex items-center gap-2 text-sm text-calm-600 hover:text-calm-700"
            >
              <Plus className="w-4 h-4" />
              Add another URL
            </button>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Additional context <span className="text-gray-400">(optional)</span>
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Any additional information that might help with the removal request..."
              rows={4}
            />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
          <Link href="/" className="btn btn-ghost">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <button
            type="submit"
            disabled={!isValid}
            className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}

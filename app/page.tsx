import Link from 'next/link';
import { ArrowRight, Shield, Lock, FileText, ExternalLink } from 'lucide-react';
import platformDataJson from '@/data/platforms.json';
import { PlatformData } from '@/lib/types';

const platformData = platformDataJson as PlatformData;

export default function IntroPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
          Take Back Control
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          A private tool to help you request removal of intimate images shared without
          your consent. Enter your details once, and we'll generate takedown requests
          for multiple platforms.
        </p>
      </div>

      {/* Privacy assurance */}
      <div className="card mb-8 bg-calm-50 border-calm-200">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-calm-100 rounded-lg">
            <Lock className="w-6 h-6 text-calm-600" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 mb-1">Your privacy is absolute</h2>
            <p className="text-gray-600 text-sm">
              Everything stays in your browser. We don't have servers, accounts, or analytics.
              Your data is never transmitted anywhere. When you close this page, you're in
              complete control of what remains.
            </p>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">How it works</h2>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-calm-100 rounded-full flex items-center justify-center text-calm-700 font-medium">
              1
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Enter your details</h3>
              <p className="text-sm text-gray-600">
                Provide your name, contact email, and the URLs of content you want removed.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-calm-100 rounded-full flex items-center justify-center text-calm-700 font-medium">
              2
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Select platforms</h3>
              <p className="text-sm text-gray-600">
                Choose which platforms you want to send takedown requests to.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-calm-100 rounded-full flex items-center justify-center text-calm-700 font-medium">
              3
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Submit requests</h3>
              <p className="text-sm text-gray-600">
                Review the generated text, copy it, and submit to each platform's reporting form.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mb-12">
        <Link href="/details" className="btn btn-primary text-lg px-8 py-4">
          Get Started
          <ArrowRight className="w-5 h-5" />
        </Link>
        <p className="mt-3 text-sm text-gray-500">
          No account required. Nothing to install.
        </p>
      </div>

      {/* Support resources */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Support resources</h2>
        <p className="text-sm text-gray-600 mb-4">
          If you need additional help, these organisations offer crisis support,
          legal guidance, and other resources:
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {platformData.resources.map((resource) => (
            <a
              key={resource.name}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-calm-50 transition-colors group"
            >
              <ExternalLink className="w-4 h-4 text-calm-500 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-medium text-gray-900 group-hover:text-calm-700">
                  {resource.name}
                </span>
                <p className="text-xs text-gray-500">{resource.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

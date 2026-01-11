export interface Platform {
  id: string;
  name: string;
  icon: string;
  reportingUrl: string;
  method: 'form' | 'email';
  emailAddress?: string;
  requiredFields: string[];
  estimatedResponseDays: string;
  notes: string;
  templateFields: {
    subject: string;
    bodyTemplate: string;
  };
}

export interface Resource {
  name: string;
  url: string;
  description: string;
}

export interface PlatformData {
  platforms: Platform[];
  resources: Resource[];
}

export interface Submission {
  platformId: string;
  status: 'pending' | 'submitted' | 'responded' | 'resolved';
  dateSubmitted?: string;
  notes?: string;
}

export interface Case {
  id: string;
  createdAt: string;
  updatedAt: string;
  victimName: string;
  contactEmail: string;
  contentUrls: string[];
  description: string;
  selectedPlatforms: string[];
  submissions: Submission[];
}

export type Step = 'intro' | 'details' | 'platforms' | 'review' | 'tracker';

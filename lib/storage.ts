import { Case, Submission } from './types';

const STORAGE_KEY = 'ncii_takedown_case';

export function generateId(): string {
  return `case_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export function saveCase(caseData: Partial<Case>): Case {
  const existing = getCase();
  const now = new Date().toISOString();
  
  const updated: Case = {
    id: existing?.id || generateId(),
    createdAt: existing?.createdAt || now,
    updatedAt: now,
    victimName: caseData.victimName ?? existing?.victimName ?? '',
    contactEmail: caseData.contactEmail ?? existing?.contactEmail ?? '',
    contentUrls: caseData.contentUrls ?? existing?.contentUrls ?? [],
    description: caseData.description ?? existing?.description ?? '',
    selectedPlatforms: caseData.selectedPlatforms ?? existing?.selectedPlatforms ?? [],
    submissions: caseData.submissions ?? existing?.submissions ?? [],
  };

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  
  return updated;
}

export function getCase(): Case | null {
  if (typeof window === 'undefined') return null;
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  
  try {
    return JSON.parse(stored) as Case;
  } catch {
    return null;
  }
}

export function clearCase(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function updateSubmission(platformId: string, update: Partial<Submission>): Case | null {
  const current = getCase();
  if (!current) return null;

  const existingIndex = current.submissions.findIndex(s => s.platformId === platformId);
  
  if (existingIndex >= 0) {
    current.submissions[existingIndex] = {
      ...current.submissions[existingIndex],
      ...update,
    };
  } else {
    current.submissions.push({
      platformId,
      status: 'pending',
      ...update,
    });
  }

  return saveCase(current);
}

export function markAsSubmitted(platformId: string): Case | null {
  return updateSubmission(platformId, {
    status: 'submitted',
    dateSubmitted: new Date().toISOString(),
  });
}

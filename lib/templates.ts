import { Platform, Case } from './types';

export function generateRequestBody(platform: Platform, caseData: Case): string {
  const template = platform.templateFields.bodyTemplate;
  
  return template
    .replace('{victimName}', caseData.victimName)
    .replace('{contactEmail}', caseData.contactEmail)
    .replace('{contentUrls}', caseData.contentUrls.join('\n'))
    .replace('{description}', caseData.description || 'No additional details provided.');
}

export function generateEmailLink(platform: Platform, caseData: Case): string {
  if (platform.method !== 'email' || !platform.emailAddress) {
    return platform.reportingUrl;
  }

  const subject = encodeURIComponent(platform.templateFields.subject);
  const body = encodeURIComponent(generateRequestBody(platform, caseData));
  
  return `mailto:${platform.emailAddress}?subject=${subject}&body=${body}`;
}

export function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    return navigator.clipboard.writeText(text)
      .then(() => true)
      .catch(() => false);
  }
  
  // Fallback for older browsers
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    return Promise.resolve(true);
  } catch {
    return Promise.resolve(false);
  }
}

import type { BlockedSite } from '@/types/blocked-site';

export function urlMatches(url: string, site: BlockedSite): boolean {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname;

    const pattern = site.url.toLowerCase();
    const targetHost = hostname.toLowerCase();

    if (pattern === targetHost) {
      return true;
    }

    if (pattern.startsWith('*.')) {
      const domain = pattern.slice(2);
      return targetHost === domain || targetHost.endsWith('.' + domain);
    }

    if (pattern.startsWith('www.')) {
      return targetHost === pattern || targetHost === pattern.slice(4);
    }

    return targetHost.endsWith('.' + pattern) || targetHost === pattern;
  } catch (error) {
    console.error('Error matching URL:', error);
    return false;
  }
}

export function findMatchingBlockedSite(
  url: string,
  sites: BlockedSite[]
): BlockedSite | null {
  for (const site of sites) {
    if (urlMatches(url, site)) {
      return site;
    }
  }
  return null;
}

export function normalizeUrl(input: string): string {
  let url = input.trim();

  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch (error) {
    return input.trim();
  }
}

export function createPattern(url: string): string {
  const normalized = normalizeUrl(url);
  return normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

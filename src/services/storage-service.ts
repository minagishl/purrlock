import type { BlockedSite } from '@/types/blocked-site';
import type { UnlockSession } from '@/types/unlock-session';

const STORAGE_KEYS = {
  BLOCKED_SITES: 'blockedSites',
  UNLOCK_SESSIONS: 'unlockSessions',
} as const;

export const storageService = {
  async getBlockedSites(): Promise<BlockedSite[]> {
    const result = await chrome.storage.sync.get(STORAGE_KEYS.BLOCKED_SITES);
    return result[STORAGE_KEYS.BLOCKED_SITES] || [];
  },

  async addBlockedSite(site: BlockedSite): Promise<void> {
    const sites = await this.getBlockedSites();
    const exists = sites.some((s) => s.url === site.url);

    if (exists) {
      throw new Error('Site is already blocked');
    }

    sites.push(site);
    await chrome.storage.sync.set({ [STORAGE_KEYS.BLOCKED_SITES]: sites });
  },

  async removeBlockedSite(siteId: string): Promise<void> {
    const sites = await this.getBlockedSites();
    const filtered = sites.filter((s) => s.id !== siteId);
    await chrome.storage.sync.set({ [STORAGE_KEYS.BLOCKED_SITES]: filtered });

    const sessions = await this.getUnlockSessions();
    const filteredSessions = sessions.filter((s) => s.siteId !== siteId);
    await chrome.storage.sync.set({
      [STORAGE_KEYS.UNLOCK_SESSIONS]: filteredSessions,
    });
  },

  async getUnlockSessions(): Promise<UnlockSession[]> {
    const result = await chrome.storage.sync.get(STORAGE_KEYS.UNLOCK_SESSIONS);
    return result[STORAGE_KEYS.UNLOCK_SESSIONS] || [];
  },

  async createUnlockSession(session: UnlockSession): Promise<void> {
    const sessions = await this.getUnlockSessions();

    const existing = sessions.findIndex((s) => s.siteId === session.siteId);
    if (existing !== -1) {
      sessions[existing] = session;
    } else {
      sessions.push(session);
    }

    await chrome.storage.sync.set({
      [STORAGE_KEYS.UNLOCK_SESSIONS]: sessions,
    });
  },

  async removeUnlockSession(sessionId: string): Promise<void> {
    const sessions = await this.getUnlockSessions();
    const filtered = sessions.filter((s) => s.id !== sessionId);
    await chrome.storage.sync.set({
      [STORAGE_KEYS.UNLOCK_SESSIONS]: filtered,
    });
  },

  async removeExpiredSessions(): Promise<void> {
    const sessions = await this.getUnlockSessions();
    const now = Date.now();
    const active = sessions.filter((s) => s.expiresAt > now);
    await chrome.storage.sync.set({
      [STORAGE_KEYS.UNLOCK_SESSIONS]: active,
    });
  },

  async getUnlockSessionForSite(siteId: string): Promise<UnlockSession | null> {
    const sessions = await this.getUnlockSessions();
    const now = Date.now();
    const session = sessions.find(
      (s) => s.siteId === siteId && s.expiresAt > now
    );
    return session || null;
  },
};

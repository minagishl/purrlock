import { storageService } from '@/services/storage-service';
import { tenorApi } from '@/services/tenor-api';
import { findMatchingBlockedSite } from '@/utils/url-matcher';
import type { CheckBlockedResponse } from '@/types/messages';

const CONTEXT_MENU_ID = 'purrlock-toggle';

chrome.runtime.onInstalled.addListener(() => {
  createContextMenus();
  cleanupExpiredSessions();
});

chrome.runtime.onStartup.addListener(() => {
  cleanupExpiredSessions();
});

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  if (tab.url) {
    updateContextMenu(tab.url);
  }
});

chrome.tabs.onUpdated.addListener((_tabId, changeInfo, tab) => {
  if (changeInfo.url && tab.url) {
    updateContextMenu(tab.url);
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'CHECK_BLOCKED') {
    handleCheckBlocked(message.url).then(sendResponse);
    return true;
  }

  if (message.type === 'CREATE_UNLOCK') {
    handleCreateUnlock(message.siteId).then(sendResponse);
    return true;
  }

  if (message.type === 'GET_CAT_GIF') {
    handleGetCatGif().then(sendResponse);
    return true;
  }

  return false;
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name.startsWith('unlock-')) {
    const sessionId = alarm.name.replace('unlock-', '');
    storageService.removeUnlockSession(sessionId);
  }
});

async function createContextMenus() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: CONTEXT_MENU_ID,
      title: 'Block this site',
      contexts: ['page'],
    });
  });
}

async function updateContextMenu(url: string) {
  try {
    const sites = await storageService.getBlockedSites();
    const matchingSite = findMatchingBlockedSite(url, sites);

    chrome.contextMenus.update(CONTEXT_MENU_ID, {
      title: matchingSite ? 'Unblock this site' : 'Block this site',
    });
  } catch (error) {
    console.error('Failed to update context menu:', error);
  }
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === CONTEXT_MENU_ID && tab?.url) {
    const sites = await storageService.getBlockedSites();
    const matchingSite = findMatchingBlockedSite(tab.url, sites);

    if (matchingSite) {
      await storageService.removeBlockedSite(matchingSite.id);
      chrome.tabs.reload(tab.id!);
    } else {
      try {
        const url = new URL(tab.url);
        const site = {
          id: crypto.randomUUID(),
          url: url.hostname,
          pattern: url.hostname.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
          addedAt: Date.now(),
        };

        await storageService.addBlockedSite(site);
        chrome.tabs.reload(tab.id!);
      } catch (error) {
        console.error('Failed to block site:', error);
      }
    }
  }
});

async function handleCheckBlocked(url: string): Promise<CheckBlockedResponse> {
  try {
    const sites = await storageService.getBlockedSites();
    const matchingSite = findMatchingBlockedSite(url, sites);

    if (!matchingSite) {
      return { blocked: false };
    }

    const session = await storageService.getUnlockSessionForSite(matchingSite.id);

    if (session && session.expiresAt > Date.now()) {
      return {
        blocked: true,
        siteId: matchingSite.id,
        unlocked: true,
        expiresAt: session.expiresAt,
      };
    }

    return {
      blocked: true,
      siteId: matchingSite.id,
      unlocked: false,
    };
  } catch (error) {
    console.error('Failed to check if site is blocked:', error);
    return { blocked: false };
  }
}

async function handleCreateUnlock(siteId: string): Promise<{ success: boolean }> {
  try {
    const session = {
      id: crypto.randomUUID(),
      siteId,
      unlockedAt: Date.now(),
      expiresAt: Date.now() + 5 * 60 * 1000,
    };

    await storageService.createUnlockSession(session);

    chrome.alarms.create(`unlock-${session.id}`, {
      when: session.expiresAt,
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to create unlock session:', error);
    return { success: false };
  }
}

async function handleGetCatGif(): Promise<{ url: string; error?: string }> {
  try {
    const url = await tenorApi.getRandomCatMeme();
    return { url };
  } catch (error) {
    console.error('Failed to get cat GIF:', error);
    return {
      url: '',
      error: 'Failed to load cat image',
    };
  }
}

async function cleanupExpiredSessions() {
  await storageService.removeExpiredSessions();
}

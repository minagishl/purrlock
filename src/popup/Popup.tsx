import { useState, useEffect } from 'react';
import { storageService } from '@/services/storage-service';
import type { BlockedSite } from '@/types/blocked-site';
import AddSiteForm from './AddSiteForm';
import SiteList from './SiteList';

export default function Popup() {
  const [blockedSites, setBlockedSites] = useState<BlockedSite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlockedSites();
  }, []);

  const loadBlockedSites = async () => {
    try {
      const sites = await storageService.getBlockedSites();
      setBlockedSites(sites);
    } catch (error) {
      console.error('Failed to load blocked sites:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSite = async (url: string) => {
    try {
      const site: BlockedSite = {
        id: crypto.randomUUID(),
        url,
        pattern: url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        addedAt: Date.now(),
      };

      await storageService.addBlockedSite(site);
      await loadBlockedSites();
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to add site');
    }
  };

  const handleRemoveSite = async (siteId: string) => {
    try {
      await storageService.removeBlockedSite(siteId);
      await loadBlockedSites();
    } catch (error) {
      console.error('Failed to remove site:', error);
    }
  };

  return (
    <div className="w-96 bg-white">
      <div className="p-4 border-b-2 border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800">Purrlock</h1>
        <p className="text-sm text-gray-600 mt-1">Block distracting sites</p>
      </div>

      <div className="p-4">
        <AddSiteForm onAdd={handleAddSite} />
      </div>

      <div className="border-t-2 border-gray-200">
        {loading ? (
          <div className="p-4 text-center text-gray-500">Loading...</div>
        ) : (
          <SiteList sites={blockedSites} onRemove={handleRemoveSite} />
        )}
      </div>
    </div>
  );
}

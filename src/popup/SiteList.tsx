import type { BlockedSite } from '@/types/blocked-site';

interface SiteListProps {
  sites: BlockedSite[];
  onRemove: (siteId: string) => void;
}

export default function SiteList({ sites, onRemove }: SiteListProps) {
  if (sites.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        No blocked sites yet
      </div>
    );
  }

  return (
    <div className="max-h-96 overflow-y-auto">
      {sites.map((site) => (
        <div
          key={site.id}
          className="flex items-center justify-between p-4 border-b border-gray-200 last:border-b-0"
        >
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-800 truncate">
              {site.url}
            </div>
            <div className="text-xs text-gray-500">
              Blocked {new Date(site.addedAt).toLocaleDateString()}
            </div>
          </div>
          <button
            onClick={() => onRemove(site.id)}
            className="ml-3 text-red-600 text-sm font-medium px-3 py-1 rounded border-2 border-red-600"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

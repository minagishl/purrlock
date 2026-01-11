import React, { useState } from 'react';
import { normalizeUrl } from '@/utils/url-matcher';

interface AddSiteFormProps {
  onAdd: (url: string) => Promise<void>;
}

export default function AddSiteForm({ onAdd }: AddSiteFormProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!input.trim()) {
      setError('Please enter a URL');
      return;
    }

    const normalized = normalizeUrl(input);

    if (!normalized || normalized === input.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    try {
      await onAdd(normalized);
      setInput('');
      setError('');
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to add site');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="example.com"
          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          disabled={loading}
        />
        {error && (
          <p className="text-sm text-red-600 mt-1">{error}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-white px-4 py-2 rounded-lg font-medium disabled:opacity-50"
      >
        {loading ? 'Adding...' : 'Block Site'}
      </button>
    </form>
  );
}

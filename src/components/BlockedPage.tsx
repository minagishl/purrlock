import { useState, useEffect } from 'react';
import CatMemeDisplay from './CatMemeDisplay';
import LogicChallenge from './LogicChallenge';

interface BlockedPageProps {
  siteId: string;
}

export default function BlockedPage({ siteId }: BlockedPageProps) {
  const [gifUrl, setGifUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showChallenge, setShowChallenge] = useState(false);

  useEffect(() => {
    loadCatGif();
  }, []);

  const loadCatGif = async () => {
    setLoading(true);
    try {
      const response = await chrome.runtime.sendMessage({
        type: 'GET_CAT_GIF',
      });

      if (response.url) {
        setGifUrl(response.url);
      } else if (response.error) {
        setError(response.error);
      }
    } catch (err) {
      setError('Failed to load cat meme');
    } finally {
      setLoading(false);
    }
  };

  const handleUnlockClick = () => {
    setShowChallenge(true);
  };

  const handleChallengeSuccess = async () => {
    try {
      await chrome.runtime.sendMessage({
        type: 'CREATE_UNLOCK',
        siteId,
      });

      window.location.reload();
    } catch (error) {
      console.error('Failed to create unlock session:', error);
    }
  };

  const handleChallengeCancel = () => {
    setShowChallenge(false);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Site Blocked
          </h1>
          <p className="text-xl text-gray-600">
            This site is blocked. Take a break and enjoy this cat.
          </p>
        </div>

        <div className="mb-8">
          <CatMemeDisplay gifUrl={gifUrl} loading={loading} error={error} />
        </div>

        <div className="text-center">
          <button
            onClick={handleUnlockClick}
            className="bg-primary text-white px-8 py-4 rounded-lg text-lg font-medium"
          >
            Unlock for 5 Minutes
          </button>
          <p className="text-sm text-gray-500 mt-4">
            Solve a logic puzzle to temporarily unblock this site
          </p>
        </div>
      </div>

      {showChallenge && (
        <LogicChallenge
          onSuccess={handleChallengeSuccess}
          onCancel={handleChallengeCancel}
        />
      )}
    </div>
  );
}

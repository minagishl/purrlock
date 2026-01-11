import { useState, useEffect } from 'react';

interface CatMemeDisplayProps {
  gifUrl: string;
  loading: boolean;
  error?: string;
}

export default function CatMemeDisplay({
  gifUrl,
  loading,
  error,
}: CatMemeDisplayProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (gifUrl) {
      setImageLoaded(false);
    }
  }, [gifUrl]);

  if (loading) {
    return (
      <div className="w-full max-w-2xl mx-auto flex items-center justify-center bg-gray-100 rounded-lg" style={{ height: '400px' }}>
        <div className="text-gray-500 text-lg">Loading cat meme...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-2xl mx-auto flex items-center justify-center bg-gray-100 rounded-lg" style={{ height: '400px' }}>
        <div className="text-gray-500 text-lg">{error}</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {!imageLoaded && (
        <div
          className="flex items-center justify-center bg-gray-100 rounded-lg"
          style={{ height: '400px' }}
        >
          <div className="text-gray-500 text-lg">Loading image...</div>
        </div>
      )}
      <img
        src={gifUrl}
        alt="Cat meme"
        className={`w-full h-auto rounded-lg ${imageLoaded ? 'block' : 'hidden'}`}
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageLoaded(true)}
      />
    </div>
  );
}

const TENOR_API_KEY = 'AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ';
const TENOR_API_URL = 'https://tenor.googleapis.com/v2/search';
const CACHE_KEY = 'cachedCatGifs';
const CACHE_SIZE = 10;

interface TenorGif {
  id: string;
  media_formats: {
    gif?: {
      url: string;
    };
    mediumgif?: {
      url: string;
    };
  };
}

interface TenorResponse {
  results: TenorGif[];
}

interface CachedGif {
  url: string;
  timestamp: number;
}

export const tenorApi = {
  async getRandomCatMeme(): Promise<string> {
    try {
      const randomOffset = Math.floor(Math.random() * 100);

      const response = await fetch(
        `${TENOR_API_URL}?q=cat meme&key=${TENOR_API_KEY}&limit=1&pos=${randomOffset}`
      );

      if (!response.ok) {
        throw new Error(`Tenor API error: ${response.status}`);
      }

      const data: TenorResponse = await response.json();

      if (data.results && data.results.length > 0) {
        const gif = data.results[0];
        const url =
          gif.media_formats.mediumgif?.url ||
          gif.media_formats.gif?.url ||
          '';

        if (url) {
          await this.cacheGif(url);
          return url;
        }
      }

      return await this.getFallbackGif();
    } catch (error) {
      console.error('Failed to fetch cat GIF from Tenor:', error);
      return await this.getFallbackGif();
    }
  },

  async cacheGif(url: string): Promise<void> {
    try {
      const cache = await this.getCache();
      cache.unshift({ url, timestamp: Date.now() });

      if (cache.length > CACHE_SIZE) {
        cache.splice(CACHE_SIZE);
      }

      await chrome.storage.local.set({ [CACHE_KEY]: cache });
    } catch (error) {
      console.error('Failed to cache GIF:', error);
    }
  },

  async getCache(): Promise<CachedGif[]> {
    try {
      const result = await chrome.storage.local.get(CACHE_KEY);
      return result[CACHE_KEY] || [];
    } catch (error) {
      console.error('Failed to get cache:', error);
      return [];
    }
  },

  async getFallbackGif(): Promise<string> {
    const cache = await this.getCache();

    if (cache.length > 0) {
      const randomIndex = Math.floor(Math.random() * cache.length);
      return cache[randomIndex].url;
    }

    return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2Y0ZjRmNCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5DYXQgaW1hZ2UgdW5hdmFpbGFibGU8L3RleHQ+PC9zdmc+';
  },
};

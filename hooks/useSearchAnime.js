// hooks/useSearchAnime.js
import { useState, useEffect } from 'react';
import axios from 'axios';
import { debounce } from 'lodash';

export const useSearchAnime = (query) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSearch = debounce(async (searchQuery) => {
    if (!searchQuery.trim()) {
      setData([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await axios.get('https://api.jikan.moe/v4/anime', {
        params: { q: searchQuery, limit: 10 },
      });
      setData(response.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, 500);

  useEffect(() => {
    fetchSearch(query);
    return () => fetchSearch.cancel();
  }, [query]);

  return { data, loading };
};
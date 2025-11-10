// hooks/useAnime.js
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

export const useTopAnime = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get('https://api.jikan.moe/v4/top/anime', {
        params: { limit: 20 },
      });
      setData(response.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, refetch: fetchData };
};
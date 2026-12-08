import { useEffect, useState } from 'react';

// whenever deps is changing api will call again. old request we are cancelling first
// otherwise if old one is slow it will come later and show wrong data
const useFetch = (apiCall, deps) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    apiCall(controller.signal)
      .then((response) => {
        setData(response);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setData(null);
        setError(err);
        setLoading(false);
      });

    return () => controller.abort();
  }, [...deps, retryCount]);

  const retry = () => setRetryCount(retryCount + 1);

  return { data, loading, error, retry };
};

export default useFetch;


import { useState, useEffect } from 'react';
import { ElectricalComponent } from '@/types/switchgear';

export function useCatalogSearch(query: string) {
  const [results, setResults] = useState<ElectricalComponent[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);



  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    async function loadData() {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/abb-catalog?q=${query}`, {
          signal: controller.signal
        });
        const data = await response.json();
        setResults(data);

      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setIsLoading(false);
      }
      return { results, isLoading, error };
    }
    loadData();
    return () => controller.abort();

  }, [query]);


}

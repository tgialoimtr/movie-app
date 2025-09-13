import { useState, useEffect } from 'react';

export const useFetch = (fetchFunction: (query: string) => Promise<any>, autoFetch=true) => {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = async (query: string = '') => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchFunction(query);
            setData(result);
        } catch (err) {
            setError(err as Error);
        } finally {
            setLoading(false);
        }

    };

    const reset = () => {
        setData([]);
        setError(null);
        setLoading(false);
    }

    useEffect(() => {
        if (autoFetch) {
            fetchData();
        }
    }, []);

    return { data, loading, error, refetch: fetchData, reset };
}
import axios, { type CancelTokenSource } from "axios";
import { useState, useEffect } from "react";

// 👇 Accepts a generic type <T> for the data
function useFetch<T = unknown>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const source: CancelTokenSource = axios.CancelToken.source();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get<T>(url, { cancelToken: source.token });
        setData(res.data);
      } catch (err: any) {
        if (axios.isCancel(err)) {
          console.log("Request canceled", err.message);
        } else {
          setError(err.message || "An error occurred.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      source.cancel("Operation canceled by the user.");
    };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;

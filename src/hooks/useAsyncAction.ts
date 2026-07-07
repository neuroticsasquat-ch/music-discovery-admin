import { useCallback, useState } from "react";
import { ApiError } from "../api/client";

interface AsyncActionState<T> {
  data: T | undefined;
  error: string | null;
  loading: boolean;
  run: (...args: unknown[]) => Promise<void>;
}

/** Shared loading/error/data bookkeeping for the fetch-on-mount and
 * submit-and-show-result patterns repeated across every page in this app. */
export function useAsyncAction<T, Args extends unknown[]>(
  action: (...args: Args) => Promise<T>,
): AsyncActionState<T> {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const run = useCallback(
    async (...args: Args) => {
      setLoading(true);
      setError(null);
      try {
        setData(await action(...args));
      } catch (err) {
        setError(err instanceof ApiError ? err.message : "Unexpected error");
      } finally {
        setLoading(false);
      }
    },
    [action],
  );

  return { data, error, loading, run: run as AsyncActionState<T>["run"] };
}

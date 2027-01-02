import { useCallback, useRef, useState } from "react";

import { messageForError } from "@/lib/app-error";

export function useRequest(fallback: string) {
  const pending = useRef(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async (action: () => Promise<void>) => {
    if (pending.current) return;

    pending.current = true;
    setLoading(true);
    setError(null);
    try {
      await action();
    } catch (error) {
      setError(messageForError(error, fallback));
    } finally {
      pending.current = false;
      setLoading(false);
    }
  }, [fallback]);

  return { run, loading, error, clearError: () => setError(null) };
}

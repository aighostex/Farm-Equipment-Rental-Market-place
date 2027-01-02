import type { Session } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { AppState } from "react-native";

import { supabase } from "@/lib/supabase";

interface AuthState {
  session: Session | null;
  loading: boolean;
  isPreview: boolean;
  startPreview: () => void;
  stopPreview: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(supabase !== null);
  const [preview, setPreview] = useState(false);
  const isPreview = __DEV__ && preview && !session;

  useEffect(() => {
    const client = supabase;
    if (!client) return;

    const { data: { subscription } } = client.auth.onAuthStateChange((_, currentSession) => {
      setSession(currentSession);
      if (currentSession) setPreview(false);
      setLoading(false);
    });

    const updateRefresh = (state: typeof AppState.currentState) => {
      if (state === "active") void client.auth.startAutoRefresh();
      else void client.auth.stopAutoRefresh();
    };

    updateRefresh(AppState.currentState);
    const appStateListener = AppState.addEventListener("change", updateRefresh);
    return () => {
      subscription.unsubscribe();
      appStateListener.remove();
      void client.auth.stopAutoRefresh();
    };
  }, []);

  function startPreview() {
    if (__DEV__ && !session) setPreview(true);
  }

  function stopPreview() {
    setPreview(false);
  }

  return (
    <AuthContext.Provider value={{ session, loading, isPreview, startPreview, stopPreview }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useSession() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useSession must be used inside AuthProvider.");
  return auth;
}

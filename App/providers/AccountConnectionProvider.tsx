import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

import { useRequest } from "@/hooks/useRequest";
import { checkAccount } from "@/lib/auth";
import { useSession } from "@/providers/AuthProvider";

interface AccountConnection {
  connected: boolean;
  profileSaved: boolean;
  loading: boolean;
  error: string | null;
  check: () => void;
}

const AccountConnectionContext = createContext<AccountConnection | null>(null);

export function AccountConnectionProvider({ children }: { children: ReactNode }) {
  const { session } = useSession();
  const userId = session?.user.id;
  const [connected, setConnected] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const { run, error, loading } = useRequest("We couldn’t check your account. Try again.");

  const check = useCallback(() => {
    if (!userId) return;

    void run(async () => {
      const result = await checkAccount();
      setConnected(true);
      if (result.profileSaved) setProfileSaved(true);
    });
  }, [run, userId]);

  useEffect(check, [check]);

  return (
    <AccountConnectionContext.Provider value={{ connected, profileSaved, loading, error, check }}>
      {children}
    </AccountConnectionContext.Provider>
  );
}

export function useAccountConnection() {
  const connection = useContext(AccountConnectionContext);
  if (!connection) throw new Error("useAccountConnection must be used inside AccountConnectionProvider.");
  return connection;
}

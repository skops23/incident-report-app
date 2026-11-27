import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './firebase';
const Context = createContext<{ user: User | null; ready: boolean }>({ user: null, ready: !auth });
export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(!auth);
  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, value => { setUser(value); setReady(true); });
  }, []);
  return <Context.Provider value={{ user, ready }}>{children}</Context.Provider>;
}
export function useSession() { return useContext(Context); }

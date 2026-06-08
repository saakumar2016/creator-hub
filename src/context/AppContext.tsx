import React, { createContext, useState, ReactNode } from 'react';

type AppContextValue = {
  loading: boolean;
  setLoading: (v: boolean) => void;
};

export const AppContext = createContext<AppContextValue>({
  loading: false,
  setLoading: () => {},
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(false);
  return (
    <AppContext.Provider value={{ loading, setLoading }}>
      {children}
    </AppContext.Provider>
  );
}

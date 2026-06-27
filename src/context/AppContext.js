import React, { createContext, useContext, useState } from "react";

const AppContext = createContext({});

export function AppProvider({ children }) {
  const [ocrText, setOcrText] = useState("");
  const [lastImportedText, setLastImportedText] = useState("");

  return (
    <AppContext.Provider
      value={{
        ocrText,
        setOcrText,
        lastImportedText,
        setLastImportedText,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
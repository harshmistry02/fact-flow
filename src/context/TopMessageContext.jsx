import { createContext, useState } from "react";

export const TopMessageContext = createContext();

export function TopMessageProvider({ children }) {
  const [isTopMessageVisible, setIsTopMessageVisible] = useState(true);

  const closeTopMessage = () => setIsTopMessageVisible(false);

  return (
    <TopMessageContext.Provider value={{ isTopMessageVisible, closeTopMessage }}>
      {children}
    </TopMessageContext.Provider>
  );
}

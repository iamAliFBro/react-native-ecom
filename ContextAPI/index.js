import { createContext, useState } from "react";

// Create context (outside component so it's stable)
export const MainContext = createContext();

const ContextProvider = ({ children }) => {
  // cart should always be an array
  const [contextCart, setContextCart] = useState([]);

  return (
    <MainContext.Provider value={{ contextCart, setContextCart }}>
      {children}
    </MainContext.Provider>
  );
};

export default ContextProvider;

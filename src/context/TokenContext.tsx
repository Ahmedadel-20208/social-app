import React, {
  createContext,
  useState,
  type ReactNode,
} from "react";
type TokenContextType = {
  userToken: string | null;
  setToken: React.Dispatch<React.SetStateAction<string | null>>;
};

export const TokenContext = createContext<TokenContextType>({
  userToken: null,
  setToken: () => undefined,
});

export function TokenContextprovider({ children }: { children: ReactNode }) {
  const [userToken, setToken] = useState<null | string>(()=>{
   return localStorage.getItem('userToken');
  })
  

  return (
    <TokenContext.Provider value={{ userToken, setToken }}>
      {children}
    </TokenContext.Provider>
  );
}

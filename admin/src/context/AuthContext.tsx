import { createContext, type ReactNode } from "react";

 type AuthContextType = {
  serverUrl?: string;
};

export const AuthDataContext = createContext<AuthContextType>({});

type Props = {
  children: ReactNode;
};

function AuthContext({ children }: Props) {
  const serverUrl = "http://localhost:5000/";

  const value: AuthContextType = {
    serverUrl,
  };

  return (
    <AuthDataContext.Provider value={value}>
      {children}
    </AuthDataContext.Provider>
  );
}

export default AuthContext;
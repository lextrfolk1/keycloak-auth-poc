import { createContext, useContext } from "react";

export const SessionContext = createContext({
  profile: null,
  loading: false,
  login: () => {},
  logout: () => {},
});

export function useSession() {
  return useContext(SessionContext);
}

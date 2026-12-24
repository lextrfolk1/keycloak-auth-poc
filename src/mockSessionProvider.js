import React, { useEffect, useState } from "react";
import { SessionContext } from "./sessionContext";

const STORAGE_KEY = "pocSessionUser";

export function MockSessionProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [loading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  const login = (username) => {
    const user = {
      username,
      firstName: username,
      lastName: "POC",
      email: `${username}@example.local`,
    };
    setProfile(user);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  };

  const logout = () => {
    setProfile(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <SessionContext.Provider value={{ profile, loading, login, logout }}>
      {children}
    </SessionContext.Provider>
  );
}

import React, { useEffect, useRef, useState } from "react";
import oidcClient from "./oidcClient";
import { SessionContext } from "./sessionContext";

export function SsoSessionProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const initialized = useRef(false);

  useEffect(() => {
    let refreshTimer = null;

    if (!initialized.current) {
      initialized.current = true;

      oidcClient
        .init({ onLoad: "login-required", checkLoginIframe: false })
        .then((authenticated) => {
          if (authenticated) {
            oidcClient.loadUserProfile().then(setProfile);
            refreshTimer = setInterval(() => {
              oidcClient.updateToken(60).catch(() => {
                oidcClient.logout({ redirectUri: window.location.origin });
              });
            }, 30000);
          }
        })
        .catch((err) => console.error("OIDC init failed", err))
        .finally(() => setLoading(false));
    }

    return () => {
      if (refreshTimer) clearInterval(refreshTimer);
    };
  }, []);

  return (
    <SessionContext.Provider
      value={{
        profile,
        loading,
        login: () => oidcClient.login(),
        logout: () => oidcClient.logout({ redirectUri: window.location.origin }),
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

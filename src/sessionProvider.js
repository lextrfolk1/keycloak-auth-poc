import React from "react";
import { MockSessionProvider } from "./mockSessionProvider";
import { SsoSessionProvider } from "./ssoSessionProvider";

const ssoEnabled = process.env.REACT_APP_ENABLE_SSO === "true";

export function SessionProvider({ children }) {
  return ssoEnabled ? (
    <SsoSessionProvider>{children}</SsoSessionProvider>
  ) : (
    <MockSessionProvider>{children}</MockSessionProvider>
  );
}

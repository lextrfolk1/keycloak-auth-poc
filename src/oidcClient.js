import Keycloak from "keycloak-js";

const oidcClient = new Keycloak({
  url: process.env.REACT_APP_OIDC_URL || "http://localhost:8080",
  realm: process.env.REACT_APP_OIDC_REALM || "poc-realm",
  clientId: process.env.REACT_APP_OIDC_CLIENT_ID || "poc-web-client",
});

export default oidcClient;

# keycloak-auth-poc

Standalone React proof-of-concept demonstrating toggling between Keycloak OIDC SSO and a local mock session.

## Configuration

Copy `.env.example` to `.env` and adjust as needed:

```env
REACT_APP_ENABLE_SSO=true
REACT_APP_OIDC_URL=http://localhost:8080
REACT_APP_OIDC_REALM=poc-realm
REACT_APP_OIDC_CLIENT_ID=poc-web-client
```

Set `REACT_APP_ENABLE_SSO=false` to use `MockSessionProvider` (local username login backed by `localStorage`).

## Structure

- `src/oidcClient.js` — `keycloak-js` client configured via `REACT_APP_OIDC_*` env vars
- `src/sessionContext.js` — React context (`SessionContext`, `useSession`)
- `src/ssoSessionProvider.js` — Keycloak SSO provider with token refresh cleanup
- `src/mockSessionProvider.js` — Offline mock login provider
- `src/sessionProvider.js` — Env-driven toggle (`REACT_APP_ENABLE_SSO`)
- `poc-login-theme/` — Generic, unbranded Keycloak login theme
- `Dockerfile`, `deployment.yaml`, `service.yaml`, `cloudbuild.yaml` — Container & Kubernetes templates

## Scripts

```bash
npm install
npm start
npm run build
```

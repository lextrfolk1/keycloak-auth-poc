import React, { useState } from "react";
import { useSession } from "./sessionContext";

function App() {
  const { profile, login, logout, loading } = useSession();
  const [username, setUsername] = useState("");

  if (loading) return <div>Loading session...</div>;

  if (!profile) {
    return login ? (
      <div style={{ padding: 20 }}>
        <h3>Keycloak Auth POC</h3>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={() => login(username)}>Sign In</button>
      </div>
    ) : (
      <div>Loading user profile...</div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>
        Welcome, {profile.firstName} {profile.lastName}
      </h2>
      <p>Email: {profile.email}</p>
      <button onClick={logout}>Sign Out</button>
    </div>
  );
}

export default App;

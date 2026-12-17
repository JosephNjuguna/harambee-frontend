import { useEffect, useState } from "react";

const TOKEN_KEY = "token"; // same key apiClient.js uses
const readToken = () => localStorage.getItem(TOKEN_KEY);

export default function useAuthStatus() {
  const [token, setToken] = useState(readToken);

  useEffect(() => {
    const sync = () => setToken(readToken());
    window.addEventListener("auth:logout", sync); // fired by apiClient on any 401
    window.addEventListener("auth:login", sync);  // optional, see note below
    window.addEventListener("storage", sync);     // login/logout in another tab
    return () => {
      window.removeEventListener("auth:logout", sync);
      window.removeEventListener("auth:login", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return { isSignedIn: Boolean(token), token };
}
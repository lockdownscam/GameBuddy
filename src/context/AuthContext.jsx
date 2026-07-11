import useLocalStorage from "../hooks/useLocalStorage";
import { AuthContext } from "./authContext";
export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("gameBuddyUser", null);
  const login = (email, name = "Player One") => setUser({ email, name });
  const logout = () => setUser(null);
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const session = JSON.parse(localStorage.getItem("session"));

    if (session) {
      const now = Date.now();
      const sessionDuration = 5 * 60 * 1000;

      if (now - session.loginTime < sessionDuration) {
        setUser(session.user);
      } else {
        localStorage.removeItem("session");
      }
    }
  }, []);

  const login = (email, password) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      const session = {
        user: storedUser,
        loginTime: Date.now(),
      };

      localStorage.setItem("session", JSON.stringify(session));
      setUser(storedUser);
      return true;
    }

    return false;
  };

  const logout = () => {
    localStorage.removeItem("session");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

import { createContext } from "react";

export const ThemeContext = createContext({
  theme: "Dark",           // default value (safety net)
  toggleTheme: () => {}     // no-op fallback to prevent crashes outside Provider
});

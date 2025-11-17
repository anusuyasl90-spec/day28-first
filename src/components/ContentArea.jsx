import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ContentArea() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme === "light" ? "bg-light" : "bg-dark"}>
      <h2>Current Theme: {theme}</h2>
      <p>This area changes color based on the active theme.</p>
    </div>
  );
}

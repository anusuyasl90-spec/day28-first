import ThemeProvider from "./context/ThemeProvider";
import ThemeToggleButton from "./components/ThemeToggleButton";
import ContentArea from "./components/ContentArea";

export default function App() {
  return (
    <ThemeProvider>
      <div className="app-container">
        <ThemeToggleButton />
        <ContentArea />
      </div>
    </ThemeProvider>
  );
}

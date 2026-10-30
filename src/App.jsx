import AppRouter from "./routes/AppRouter";
import { ThemeProvider } from "./centext/ThemeCentext";

const App = () => {
  return (
    <ThemeProvider>
      <AppRouter />
    </ThemeProvider>
  );
};

export default App;
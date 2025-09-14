import { Routes, Route } from "react-router-dom";
import { Layout, NotificationSystem, ReduxDevTools } from "./components";
import { Home, About, Contact } from "./pages";
import { GlobalStyle, ThemeProvider } from "./styles";

function App() {
  return (
    <ThemeProvider>
      <GlobalStyle />
      <NotificationSystem />
      <ReduxDevTools />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;

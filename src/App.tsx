import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/marketing/home";
import PrivacyPolicyPage from "./pages/marketing/privacy-policy";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

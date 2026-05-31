import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginForm from "./components/Auth/LoginForm";
import SignupForm from "./components/Auth/SignupForm";
import ExplorePage from "./pages/ExplorePage";
import CountryDetailsPage from "./pages/CountryDetailsPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginForm />} />
      <Route path="/signup" element={<SignupForm />} />
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/country/:code" element={<CountryDetailsPage />} />
    </Routes>
  );
}

export default App;
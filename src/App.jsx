import { HashRouter as BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TickerBar from "./components/TickerBar";
import Home from "./pages/Home";
import Picks from "./pages/Picks";
import Pricing from "./pages/Pricing";
import Redirect from "./pages/Redirect";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen font-body bg-brand-bg text-white">
        <Navbar />
        <TickerBar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/picks" element={<Picks />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/go/:bookmaker" element={<Redirect />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="*"
              element={
                <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-24">
                  <p className="font-display text-8xl text-brand-purple-light mb-4">404</p>
                  <p className="font-display text-3xl text-white tracking-wide mb-3">PAGE NOT FOUND</p>
                  <p className="font-body text-gray-400 mb-8">The page you're looking for doesn't exist.</p>
                  <a href="/" className="btn-primary">Back to Home →</a>
                </div>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

import { useEffect, useState } from "react";
import InnModal from "./components/InnModal";
import OrderForm from "./components/OrderForm";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ThankYou from "./pages/ThankYou"; // Yangi sahifa importi
import { ToastContainer } from "react-toastify"; // Toast container importi
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const [innOk, setInnOk] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-zinc-950 transition-colors duration-300">
      <div className="flex justify-end px-4 pt-4">
        <button
          onClick={() => setIsDark(!isDark)}
          className="bg-gray-300 dark:bg-zinc-800 text-sm text-gray-900 dark:text-white px-4 py-2 rounded-lg shadow"
        >
          {isDark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              !innOk ? (
                <InnModal onSuccess={() => setInnOk(true)} />
              ) : (
                <OrderForm />
              )
            }
          />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </div>
  );
};

export default App;

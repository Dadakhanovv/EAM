import { useState, useEffect } from "react";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import { TextField } from "@mui/material";
import Slide from "@mui/material/Slide";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import rawCompanies from "../data/companies.json";

// 🔍 JSON ichidan haqiqiy massivni olish (universal)
function extractArray(obj) {
  if (Array.isArray(obj)) return obj;
  if (obj && typeof obj === "object") {
    for (const key of Object.keys(obj)) {
      const result = extractArray(obj[key]);
      if (Array.isArray(result) && result.length) return result;
    }
  }
  return [];
}

let companies = extractArray(rawCompanies);

// 🛠 Kalitlarni normalizatsiya qilish
companies = companies.map((c) => ({
  nomi: c["Kompaniya nomi"] || "",
  stir: String(c["STIR"] || "")
    .replace(/[^\d]/g, "") // faqat raqamlarni qoldirish
    .trim(),
}));

console.log("Companies length:", companies.length);
console.log("First company:", companies[0]);

const SlideTransition = (props) => <Slide {...props} direction="down" />;

const InnModal = ({ onSuccess }) => {
  const [inn, setInn] = useState("");
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMsg, setAlertMsg] = useState("");

  useEffect(() => {
    const savedINN = localStorage.getItem("inn");
    if (savedINN) {
      onSuccess(savedINN);
    }
  }, []);

  const handleSubmit = () => {
    const cleanInn = inn.trim();

    // 🧪 STIR validatsiya
    const isValidINN = /^\d{9,10}$/.test(cleanInn);
    if (!isValidINN) {
      setAlertMsg("Xatolik! Iltimos, STIR’ni qayta tekshirib kiriting.");
      setAlertType("error");
      setOpen(true);
      setError(true);
      return;
    }

    // 🔍 STIR bo‘yicha qidirish
    const matchedCompany = companies.find(
      (company) => company.stir === cleanInn
    );

    if (matchedCompany) {
      console.log("✅ Topilgan kompaniya:", matchedCompany);
      localStorage.setItem("inn", cleanInn);
      setAlertMsg("Xush kelibsiz!"); // faqat xush kelibsiz
      setAlertType("success");
      setOpen(true);
      setError(false);
      setTimeout(() => onSuccess(cleanInn), 1500);
    } else {
      console.log("❌ Bunday STIR topilmadi:", cleanInn);
      setAlertMsg("Bunday STIR topilmadi. Qayta urinib ko‘ring.");
      setAlertType("error");
      setOpen(true);
      setError(true);
    }
  };

  return (
    <>
      {/* Snackbar */}
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        TransitionComponent={SlideTransition}
        sx={{ top: { xs: 10, sm: 20 } }}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          onClose={() => setOpen(false)}
          iconMapping={{
            success: <CheckCircleRoundedIcon fontSize="inherit" />,
            error: <ErrorOutlineRoundedIcon fontSize="inherit" />,
          }}
          severity={alertType}
          sx={{
            width: "100%",
            maxWidth: "400px",
            mx: "auto",
            fontSize: "0.95rem",
            fontWeight: 500,
            borderRadius: "12px",
            background:
              alertType === "success"
                ? "linear-gradient(135deg, #22c55e, #16a34a)"
                : "linear-gradient(135deg, #f87171, #dc2626)",
            color: "#fff",
            backdropFilter: "blur(6px)",
            boxShadow:
              alertType === "success"
                ? "0 4px 12px rgba(34, 197, 94, 0.3)"
                : "0 4px 12px rgba(220, 38, 38, 0.3)",
          }}
        >
          {alertMsg}
        </MuiAlert>
      </Snackbar>

      {/* Modal */}
      <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 px-4">
        <div className="bg-white w-full max-w-md sm:max-w-lg md:max-w-xl p-6 sm:p-8 rounded-2xl shadow-xl">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 text-center text-gray-800">
            STIR kiritish
          </h2>

          <TextField
            fullWidth
            variant="outlined"
            label="Masalan: 123456789"
            value={inn}
            onChange={(e) => setInn(e.target.value)}
            error={error}
            helperText={
              error
                ? "STIR noto‘g‘ri yoki mavjud emas. Iltimos, qayta tekshirib kiriting."
                : " "
            }
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#fff",
                "&:hover fieldset": {
                  borderColor: error ? "#ef4444" : "#38bdf8",
                },
                "&.Mui-focused fieldset": {
                  borderColor: error ? "#ef4444" : "#3b82f6",
                  boxShadow: error
                    ? "0 0 0 3px rgba(239,68,68,0.2)"
                    : "0 0 0 3px rgba(59,130,246,0.2)",
                },
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: error ? "#ef4444" : "#ccc",
              },
              "& .MuiFormHelperText-root": {
                color: error ? "#ef4444" : "#6b7280",
                fontWeight: 500,
              },
            }}
          />

          <p className="text-gray-500 text-sm mt-2">
            Iltimos, 9 yoki 10 xonali STIR raqamini kiriting
          </p>

          <button
            onClick={handleSubmit}
            className="mt-4 w-full bg-blue-600 text-white text-base sm:text-lg font-medium py-3 rounded-lg hover:bg-blue-700 transition-all"
          >
            Davom etish
          </button>
        </div>
      </div>
    </>
  );
};

export default InnModal;

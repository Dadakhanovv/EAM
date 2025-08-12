import { useState } from "react";
import OrderHeader from "./OrderHeader";
import InputPhone from "./InputPhone";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@mui/material";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import companies from "../data/companies.json";

// 📊 Progress bar komponenti
const ProgressBar = ({ step, totalSteps }) => {
  const progress = (step / totalSteps) * 100;
  return (
    <div className="w-full bg-gray-200 dark:bg-zinc-700 h-3 rounded-full mb-6 overflow-hidden">
      <div
        className="h-full bg-blue-500 dark:bg-blue-400 transition-all duration-500"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

const OrderForm = () => {
  const innFromStorage = localStorage.getItem("inn") || "";
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    company: "",
    address: "",
    phone: "",
    email: "",
    stirOked: "",
    bankName: "",
    bankAccount: "",
    bankMfo: "",
    totalEmployees: "",
    technicalStaff: "",
    contactName: "",
    contactPosition: "",
    contactPhone: "",
    inn: innFromStorage,
    recordEmail: false,
    electricity: "",
    gas: "",
    fuel: "",
    petrol: "",
    diesel: "",
    lpg: "",
    cng: "",
    powerSystem: "",
    gasSystem: "",
    heatSystem: "",
    steamSystem: "",
    airSystem: "",
    waterSystem: "",
    circulationSystem: "",
    localCycle: "",
    techWater: "",
    productionWater: "",
    clientName: "",
    formDate: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;

    setForm((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Faqat "inn" inputiga kiritilganda ishlaydi
    if (name === "inn" && value.length >= 9) {
      const foundCompany = companies.find(
        (company) => company.stir === parseInt(value)
      );

      if (foundCompany) {
        setForm((prev) => ({
          ...prev,
          company: foundCompany.name || "",
          address: foundCompany.address || "",
          activity: foundCompany.activity || "",
          electricity: foundCompany.electricity || "",
          gas: foundCompany.gas || "",
          oil: foundCompany.oil || "",
          total_energy: foundCompany.total_energy || "",
        }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 5) {
      nextStep();
    } else {
      console.log("Yuborilgan ma'lumot:", form);
      toast.success("Ma'lumotlar yuborildi!");
      setTimeout(() => {
        navigate("/thank-you");
      }, 1500);
    }
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <OrderHeader />
      <ProgressBar step={step} totalSteps={5} />
      <ToastContainer />
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-zinc-900 p-6 sm:p-10 rounded-2xl shadow-xl"
      >
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <Input
                label="Korxona to‘liq nomi"
                name="company"
                value={form.company}
                onChange={handleChange}
              />
              <Input
                label="Pochta manzili"
                name="address"
                value={form.address}
                onChange={handleChange}
              />
              <InputPhone
                label="Telefon raqami"
                name="phone"
                value={form.phone}
                onChange={(val) => setForm({ ...form, phone: val })}
              />
              <div className="sm:col-span-2">
                <label className="mb-1 font-medium text-gray-700 dark:text-white block">
                  Email <span className="text-red-600">*</span>
                </label>
                <Input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                />
                <div className="mt-2 flex items-center">
                  <input
                    type="checkbox"
                    name="recordEmail"
                    checked={form.recordEmail}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    <strong>{form.email || "you@example.com"}</strong> elektron
                    pochta manzili sifatida biriktiriladi
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <Input
                label="STIR; OKED"
                name="stirOked"
                value={form.stirOked}
                onChange={handleChange}
              />
              <Input
                label="Bank nomi"
                name="bankName"
                value={form.bankName}
                onChange={handleChange}
              />
              <Input
                label="Bank hisob raqami"
                name="bankAccount"
                value={form.bankAccount}
                onChange={handleChange}
              />
              <Input
                label="Bank MFO"
                name="bankMfo"
                value={form.bankMfo}
                onChange={handleChange}
              />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <Input
                label="Ishchilar soni (umumiy)"
                name="totalEmployees"
                type="number"
                value={form.totalEmployees}
                onChange={handleChange}
              />
              <Input
                label="Texnik xodimlar soni"
                name="technicalStaff"
                type="number"
                value={form.technicalStaff}
                onChange={handleChange}
              />
              <Input
                label="Mas'ul shaxs F.I.SH."
                name="contactName"
                value={form.contactName}
                onChange={handleChange}
              />
              <Input
                label="Lavozimi"
                name="contactPosition"
                value={form.contactPosition}
                onChange={handleChange}
              />
              <InputPhone
                label="Aloqa uchun telefon raqami"
                name="contactPhone"
                value={form.contactPhone}
                onChange={(val) => setForm({ ...form, contactPhone: val })}
              />
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <Input
                label="Elektroenergiya (ming kWt soat)"
                name="electricity"
                type="number"
                value={form.electricity}
                onChange={handleChange}
              />
              <Input
                label="Tabiy gaz (ming m³)"
                name="gas"
                type="number"
                value={form.gas}
                onChange={handleChange}
              />
              <Input
                label="Kotel-yoqilg‘i (tonna)"
                name="fuel"
                type="number"
                value={form.fuel}
                onChange={handleChange}
              />
              <Input
                label="Benzin (tonna)"
                name="petrol"
                type="number"
                value={form.petrol}
                onChange={handleChange}
              />
              <Input
                label="Dizel yoqilg‘i (tonna)"
                name="diesel"
                type="number"
                value={form.diesel}
                onChange={handleChange}
              />
              <Input
                label="SGP – Propan (tonna)"
                name="lpg"
                type="number"
                value={form.lpg}
                onChange={handleChange}
              />
              <Input
                label="SMG – Metan (tonna)"
                name="cng"
                type="number"
                value={form.cng}
                onChange={handleChange}
              />
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {[
                { label: "Elektr ta'minoti tizimi", name: "powerSystem" },
                { label: "Tabiiy gaz ta'minoti tizimi", name: "gasSystem" },
                { label: "Issiqlik ta'minoti", name: "heatSystem" },
                { label: "Bug‘ ta'minoti", name: "steamSystem" },
                { label: "Siqilgan havo ta'minoti", name: "airSystem" },
                { label: "Suv ta'minoti", name: "waterSystem" },
                {
                  label: "Umumiy aylanma suv tsikli",
                  name: "circulationSystem",
                },
                { label: "Lokal aylanma tsikl", name: "localCycle" },
                { label: "Texnik suv qabul qilish", name: "techWater" },
                {
                  label: "Ishlab chiqarish suv iste'moli",
                  name: "productionWater",
                },
              ].map((item) => (
                <div key={item.name} className="flex flex-col">
                  <label className="mb-1 font-medium text-gray-700 dark:text-white">
                    {item.label}
                  </label>
                  <select
                    name={item.name}
                    value={form[item.name]}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-gray-900 dark:text-white rounded-lg p-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 hover:border-blue-400"
                  >
                    <option value="">Tanlang</option>
                    <option value="Bor">Bor</option>
                    <option value="Yo‘q">Yo‘q</option>
                  </select>
                </div>
              ))}
              <Input
                label="Buyurtmachi F.I.SH"
                name="clientName"
                value={form.clientName}
                onChange={handleChange}
              />
              <Input
                label="Anketa to‘ldirilgan sana *"
                name="formDate"
                type="date"
                value={form.formDate}
                onChange={handleChange}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between pt-10 gap-4">
          {step > 1 && (
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<ArrowBackIosNewRoundedIcon />}
              onClick={prevStep}
              sx={{
                borderRadius: 2,
                textTransform: "none",
                px: 3,
                py: 1,
                color: "black",
                borderColor: "rgba(0, 0, 0, 0.23)",
                backgroundColor: "transparent",
                "&:hover": {
                  backgroundColor: "rgba(59,130,246,0.04)",
                  borderColor: "#3b82f6",
                },
                ".dark &": {
                  color: "#000",
                  backgroundColor: "#fff",
                  borderColor: "#fff",
                  "&:hover": {
                    backgroundColor: "#f4f4f5",
                    color: "#1e40af",
                  },
                },
              }}
            >
              Orqaga
            </Button>
          )}

          <Button
            type="submit"
            variant="contained"
            endIcon={
              step < 5 ? <ArrowForwardIosRoundedIcon /> : <SendRoundedIcon />
            }
            sx={{
              ml: "auto",
              borderRadius: 2,
              background:
                step < 5
                  ? "linear-gradient(135deg, #3b82f6, #2563eb)"
                  : "linear-gradient(135deg, #10b981, #059669)",
              textTransform: "none",
              fontWeight: "bold",
              px: 4,
              py: 1.5,
              color: "white",
              "&:hover": {
                background:
                  step < 5
                    ? "linear-gradient(135deg, #2563eb, #1d4ed8)"
                    : "linear-gradient(135deg, #059669, #047857)",
              },
            }}
          >
            {step < 5 ? "Davom et" : "Yuborish"}
          </Button>
        </div>
      </form>
    </div>
  );
};

const Input = ({ label, name, value, onChange, type = "text" }) => (
  <div className="flex flex-col">
    <label
      htmlFor={name}
      className="mb-1 font-medium text-gray-700 dark:text-white"
    >
      {label}
    </label>
    <input
      type={type}
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      required
      placeholder={label}
      className="
        border border-gray-300 dark:border-zinc-600
        bg-white dark:bg-zinc-800
        text-gray-900 dark:text-white
        rounded-lg p-3 text-base
        focus:outline-none
        focus:ring-2 focus:ring-blue-500
        focus:border-blue-500
        transition duration-200
        hover:border-blue-400
        placeholder-gray-400 dark:placeholder-gray-500
      "
    />
  </div>
);

export default OrderForm;

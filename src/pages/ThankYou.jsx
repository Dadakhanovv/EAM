import React from "react";
import { FaHandshake } from "react-icons/fa";
import { motion } from "framer-motion";

const ThankYou = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-900 px-4">
      <div className="text-center space-y-8">
        <motion.div
          className="inline-flex justify-center"
          initial={{ scale: 0.8 }}
          animate={{ scale: [0.8, 1.1, 1] }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <motion.div
            animate={{ rotate: [0, -8, 8, -5, 5, 0] }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <FaHandshake size={120} color="#059669" />
          </motion.div>
        </motion.div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-green-600">
          Rahmat!
        </h1>
        <p className="mt-2 text-lg text-gray-700 dark:text-gray-300 max-w-md mx-auto">
          Ma'lumotlaringiz muvaffaqiyatli yuborildi. Tez orada siz bilan
          bog'lanamiz.
        </p>
      </div>
    </div>
  );
};

export default ThankYou;

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const InputPhone = ({ value, onChange, label, name }) => {
  const handlePhoneChange = (val) => {
    if (typeof onChange === "function") {
      onChange(val); // bu yerda faqat string yuboramiz!
    }
  };

  return (
    <div className="flex flex-col">
      <label className="mb-1 font-medium text-gray-700 dark:text-white">
        {label}
      </label>
      <PhoneInput
        country={"uz"}
        value={value}
        onChange={handlePhoneChange}
        inputProps={{
          required: true,
          name,
        }}
        containerStyle={{ width: "100%" }}
        inputStyle={{
          width: "100%",
          height: "45px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
};

export default InputPhone;

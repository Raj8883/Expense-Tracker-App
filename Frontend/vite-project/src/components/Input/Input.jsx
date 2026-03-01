import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Input = ({ value, onChange, label, placeholder, type }) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
        </label>
      )}

      {/* Input box with icon */}
      <div className="relative flex items-center">
        <input
          type={type === "password" ? (showPassword ? "text" : "password") : type}
          placeholder={placeholder}
          className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 pr-12 
                     focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
                     text-gray-900 text-sm placeholder-gray-400 transition-all duration-200
                     bg-gray-50 focus:bg-white"
          value={value}
          onChange={onChange}
        />

        {/* Password toggle icon */}
        {type === "password" && (
          <button
            type="button"
            className="absolute right-4 text-gray-400 hover:text-purple-600 transition-colors duration-200"
            onClick={toggleShowPassword}
          >
            {showPassword ? <FaRegEye size={20} /> : <FaRegEyeSlash size={20} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;

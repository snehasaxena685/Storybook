import React from "react";
import { InputFieldProps } from "../InputField.types";

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
}) => {
  // Tailwind size maps
  const sizeClasses = {
    sm: "text-sm py-1 px-2",
    md: "text-base py-2 px-3",
    lg: "text-lg py-3 px-4",
  };

  // Tailwind variant maps
  const variantClasses = {
    outlined: "border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500",
    filled: "bg-gray-100 border border-transparent focus:ring-2 focus:ring-blue-500",
    ghost: "border-b border-gray-300 bg-transparent focus:border-blue-500",
  };

  return (
    <div className="flex flex-col w-full">
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-200">
          {label}
        </label>
      )}

      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`rounded-md outline-none transition w-full
          ${sizeClasses[size]}
          ${variantClasses[variant]}
          ${invalid ? "border-red-500 focus:ring-red-500" : ""}
          ${disabled ? "bg-gray-200 cursor-not-allowed opacity-70" : ""}`}
      />

      {invalid && errorMessage ? (
        <span className="text-sm text-red-600 mt-1">{errorMessage}</span>
      ) : (
        helperText && <span className="text-sm text-gray-500 mt-1">{helperText}</span>
      )}
    </div>
  );
};

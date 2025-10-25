import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center justify-center px-8 py-2 rounded-full font-medium transition-all duration-300 ease-in-out
        border 
        ${
          disabled
            ? "bg-gray-300 dark:bg-zinc-600 cursor-not-allowed text-gray-500 dark:text-zinc-400"
            : "bg-gray-100 dark:bg-zinc-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-zinc-600 cursor-pointer"
        } 
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;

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
      className={`flex items-center justify-center px-8 py-2 rounded-full font-medium transition-all duration-300 ease-in-out
        ${
          disabled
            ? "bg-zinc-600 cursor-not-allowed text-zinc-400"
            : "bg-zinc-700 hover:bg-zinc-600 text-white cursor-pointer"
        } 
        border border-zinc-600 ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;

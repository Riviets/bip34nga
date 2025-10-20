import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = "button",
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`flex cursor-pointer items-center justify-center px-8 py-2 rounded-full
        bg-zinc-700 border border-zinc-600 text-white font-medium
        hover:bg-zinc-600 transition-colors duration-200
        ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;

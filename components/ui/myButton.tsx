"use client";
import { useState } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "ghost"
  | "tertiary"
  | "recall";
type ButtonType = "button" | "submit" | "reset";

interface MyButtonProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  type?: ButtonType;
  variant?: ButtonVariant;
  isLoading?: boolean;
  children: React.ReactNode;
}

export default function MyButton({
  onClick,
  disabled = false,
  type = "button",
  variant = "primary",
  isLoading = false,
  children,
}: MyButtonProps) {
  const [isClicking, setIsClicking] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isClicking || isLoading) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    setIsClicking(true);
    onClick?.(e);

    setTimeout(() => {
      setIsClicking(false);
    }, 200);
  };

  const getVariantStyles = () => {
    if (disabled || isClicking || isLoading) {
      return "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200";
    }

    const variants = {
      primary: `
      hover:bg-gradient-to-r
        hover:from-brand-primary hover:to-brand-primary-light
        text-brand-primary border border-brand-primary
        focus:ring-secondary-500 hover:text-white 
        shadow-lg shadow-secondary-500/25 hover:shadow-xl hover:shadow-secondary-500/30
      `,
      secondary: `
      hover:bg-gradient-to-r
        hover:from-blue-500 hover:to-blue-600
        text-blue border border-blue-500
        text-blue-600 border border-blue-600
        hover:border-blue-700 focus:ring-blue-500
        hover:text-white
      `,
      success: `
        hover:from-emerald-600 hover:to-emerald-700
        text-emerald-600 border border-emerald-600
        hover:border-emerald-700 focus:ring-emerald-500
        hover:bg-gradient-to-r hover:text-white
      `,
      danger: `
        hover:bg-gradient-to-r
        hover:from-red-500 hover:to-red-600
        text-red-500 border border-red-600
        hover:border-red-700 focus:ring-red-500
        hover:text-white
      `,
      ghost: `
        bg-transparent hover:bg-gray-50 
        text-gray-700 hover:text-gray-900
        border border-transparent hover:border-gray-200
        focus:ring-gray-500
      `,
      tertiary: `
        hover:bg-gradient-to-r 
        hover:from-purple-500 hover:to-purple-600 
        text-purple-600 border border-purple-600 
        hover:border-purple-700 focus:ring-purple-500 
        hover:text-white
`,
      recall: `
  hover:bg-gradient-to-r
  hover:from-slate-500 hover:to-slate-600
  text-slate-600 border border-slate-600
  hover:border-slate-700 focus:ring-slate-500
  hover:text-white
`,
    };

    return variants[variant];
  };
  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={`
        relative px-2 py-1 rounded-lg text-xs font-medium
        transition-all duration-200 ease-in-out
        transform active:scale-[0.98]
        focus:outline-none
        shadow-sm hover:shadow-md
        ${disabled || isLoading ? "" : "hover:cursor-pointer"}
        ${!disabled && !isLoading && "hover:-translate-y-0.5"}
        ${getVariantStyles()}
      `}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {!disabled && !isLoading && variant !== "ghost" && (
        <div className="absolute inset-0 rounded-lg bg-linear-to-b from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-200" />
      )}
    </button>
  );
}

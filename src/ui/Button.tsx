import type { ReactNode } from "react";


interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}

const Button = ({ children, onClick, type = "button" }: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="inline-flex items-center rounded-lg bg-primary px-6 py-3 font-medium text-background transition-colors hover:opacity-90"
    >
      {children}
    </button>
  );
};

export default Button;

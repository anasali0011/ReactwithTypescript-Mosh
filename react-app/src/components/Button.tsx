import type { ReactNode } from "react";

interface ButtonProps {
  color?: string;
  onClick: () => void;
  children: ReactNode;
}

const Button = ({ color = "primary", onClick, children }: ButtonProps) => {
  return (
    <button className={`btn btn-${color}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;

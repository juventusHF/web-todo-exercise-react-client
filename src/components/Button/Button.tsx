import type {ReactNode} from "react";
import styles from "./Button.module.css";

type ButtonProps = {
  variant?: "primary" | "secondary" | "danger";
  type?: "button" | "submit";
  onClick?: () => void;
  children: ReactNode;
}

export function Button({variant = "primary", type = "button", onClick, children}: ButtonProps) {
  return <button className={styles[variant]} type={type} onClick={onClick}>{children}</button>;
}

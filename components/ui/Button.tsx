import { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "danger" | "secondary"
}

export function Button({
    variant = "primary",
    children,
    ...props
}: Props) {
    const styles = {
        primary: "bg-yellow-600 hover:bg-yellow-700",
        danger: "bg-red-600 hover:bg-red-700",
        secondary: "bg-blue-600 hover:bg-blue-700",
    }

    return (
        <button className={`rounded-lg px-4 py-2 font-medium text-white transition ${styles[variant]}`} {...props}>
            {children}
        </button>
    )
}
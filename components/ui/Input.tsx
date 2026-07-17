"use client"

import { FieldError, UseFormRegisterReturn } from "react-hook-form"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>{
    label?: string,
    error?: FieldError,
    register?: UseFormRegisterReturn,
}

export function Input({
    label,
    error,
    register,
    className = '',
    ...props
}: InputProps) {
    return (
        <div className="flex flex-col gap-2">
            {label && (
                <label className="text-sm fonr-medium text-zinc-400">
                    {label}
                </label>
            )}
            <input
                {...register}
                {...props}
                className={`
                    rounded-lg
                    border
                    border-zinc-700
                    bg-zinc-800
                    px-4
                    py-3
                    text-white
                    placeholder:text-zinc-500
                    outline-none
                    transition
                    focus:border-yellow-500
                    ${error ? "border-red-500" : ""}
                    ${className}
                `}
            />

            {error && (
                <span className="text-sm text-red-400">
                    {error.message}
                </span>
            )}
        </div>
    )
}

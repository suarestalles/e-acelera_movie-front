import { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: FieldError;
    register?: UseFormRegisterReturn;
}

export function TextArea({
    label,
    error,
    register,
    className="",
    ...props
}: TextAreaProps) {
    return (
        <div className="flex flex-col gap-2">
            {label && (
                <label className="text-sm font-medium text-zinc-200">
                    {label}
                </label>
            )}  
            <textarea
                {...register}
                {...props}
                className={`min-h-32 resize-none rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-yellow-500 ${error ? "border-red-500" : ""} ${className}`}
            >
            </textarea>
            {error && (
                <span className="text-sm text-red-400">
                    {error.message}
                </span>
            )}
        </div> 
    )
}
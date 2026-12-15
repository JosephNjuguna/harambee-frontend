import { useId } from "react";

function Input({
    label, 
    type = "text", 
    value, 
    onChange, 
    placeholder, 
    error
}) {
    const id = useId();

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="block mb-1 text-sm font-medium text-gray-700"
                >
                    {label}
                </label>
            )}

            <input
                id={id}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                aria-label={label || placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                className={`w-full px-3 py-2 text-sm bg-white
                    border rounded-md outline-none
                    placeholder:text-gray-500
                    ${
                        error
                            ? "border-red-500"
                            : "border-gray-300 focus:border-[#10765D]"
                    }`}
            />

            {error && (
                <p id={`${id}-error`} className="mt-1 text-xs text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}

export default Input;
function Button({
    children,
    variant = "primary",
    type = "button",
    onClick,
    className = "",
}) {
    const variants = {
        primary: "bg-[#10765D] text-white hover:bg-[#0B5C49]",
        outline: "border border-[#10765D] text-[#10765D] hover:bg-green-50",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`px-4 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors
                    ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
}

export default Button;
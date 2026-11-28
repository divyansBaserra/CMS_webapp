import React from "react";

export default function Button({
    children,
    type = "button",
    bgColor = "bg-[#0066cc] hover:bg-[#0071e3]",
    textColor = "text-white",
    className = "",
    ...props
}) {
    return (
        <button
            type={type}
            className={`inline-flex items-center justify-center font-medium text-[15px] sm:text-[17px] tracking-[-0.015em] px-6 py-2.5 sm:py-3 rounded-full transition-all duration-150 cursor-pointer active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed ${bgColor} ${textColor} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

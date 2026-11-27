import React, { useId } from "react";

const Input = React.forwardRef(function Input(
  { label, type = "text", error, helperText, className = "", ...props },
  ref
) {
  const id = useId();

  return (
    <div className="w-full text-left">
      {label && (
        <label
          className="inline-block mb-1.5 text-xs sm:text-[13px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] tracking-[-0.01em] transition-colors"
          htmlFor={id}
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          type={type}
          id={id}
          ref={ref}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-[#161618] text-[#1d1d1f] dark:text-[#f5f5f7] placeholder:text-[#86868b] dark:placeholder:text-[#6e6e73] outline-none transition-all duration-150 text-[15px] tracking-[-0.012em] ${
            error
              ? "border border-[#ff3b30] dark:border-[#ff453a] focus:border-[#ff3b30] dark:focus:border-[#ff453a] focus:ring-4 focus:ring-[#ff3b30]/15 bg-[#ff3b30]/[0.02]"
              : "border border-black/[0.12] dark:border-white/[0.15] hover:border-black/[0.2] dark:hover:border-white/[0.25] focus:border-[#0066cc] dark:focus:border-[#2997ff] focus:ring-4 focus:ring-[#0066cc]/15 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          } ${className}`}
          {...props}
        />

        {error && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#ff3b30] dark:text-[#ff453a] pointer-events-none">
            <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
        )}
      </div>

      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-xs text-[#ff3b30] dark:text-[#ff453a] flex items-center gap-1 font-normal tracking-[-0.01em] animate-in fade-in"
        >
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p
          id={`${id}-helper`}
          className="mt-1.5 text-xs text-[#86868b] dark:text-[#a1a1a6] font-normal tracking-[-0.01em]"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

export default Input;

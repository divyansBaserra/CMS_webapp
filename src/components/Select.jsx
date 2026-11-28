import React, { useId } from "react";

const Select = React.forwardRef(function Select(
  { options = [], label, className = "", ...props },
  ref
) {
  const id = useId();
  return (
    <div className="w-full text-left">
      {label && (
        <label
          htmlFor={id}
          className="inline-block mb-2 text-sm sm:text-[15px] font-semibold text-slate-800 dark:text-zinc-200 transition-colors"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <select
          {...props}
          id={id}
          ref={ref}
          className={`w-full appearance-none px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 text-slate-900 dark:text-white border border-slate-200 dark:border-zinc-800 outline-none transition-all duration-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/15 hover:border-slate-300 dark:hover:border-zinc-700 cursor-pointer text-base ${className}`}
        >
          {options?.map((option) => (
            <option key={option} value={option} className="bg-white dark:bg-zinc-900 text-slate-900 dark:text-white">
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-slate-400 dark:text-zinc-500">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </div>
  );
});

export default Select;

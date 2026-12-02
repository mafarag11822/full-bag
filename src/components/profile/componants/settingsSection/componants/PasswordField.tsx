"use client";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function PasswordField({
  id,
  label,
  placeholder,
  minLength,
  helperText,
}: {
  id: string;
  label: string;
  placeholder: string;
  minLength?: number;
  helperText?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-[#39463c]"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          required
          minLength={minLength}
          className="w-full rounded-xl border border-[#dfe4d9] bg-white px-4 py-3 pr-12 text-sm text-[#192321] outline-none transition placeholder:text-[#899084] focus:border-[#91aa75] focus:ring-2 focus:ring-[#91aa75]/20"
        />
        <button
          type="button"
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          onClick={() => setVisible((current) => !current)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#899084] transition-colors hover:text-[#526545] focus-visible:outline-2 focus-visible:outline-[#526545]"
        >
          {visible ? (
            <EyeOff size={17} aria-hidden="true" />
          ) : (
            <Eye size={17} aria-hidden="true" />
          )}
        </button>
      </div>
      {helperText && (
        <p className="mt-1 text-xs text-[#74796f]">{helperText}</p>
      )}
    </div>
  );
}

import React from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  onChange: (value: string) => void;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  value,
  placeholder,
  error,
  helperText,
  onChange,
}) => {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-zinc-300 mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition ${
          error
            ? 'border-red-500 focus:border-red-400'
            : 'border-zinc-800 focus:border-brand-gold'
        }`}
      />
      {error ? (
        <p className="mt-1 text-xs text-red-400">{error}</p>
      ) : helperText ? (
        <p className="mt-1 text-[11px] text-zinc-500">{helperText}</p>
      ) : null}
    </div>
  );
};

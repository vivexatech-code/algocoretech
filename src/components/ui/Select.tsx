import { cn } from "@/lib/utils";
import type { SelectHTMLAttributes } from "react";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: { label: string; value: string }[];
  placeholder?: string;
};

export function Select({
  label,
  error,
  options,
  placeholder = "Select an option",
  className,
  id,
  ...props
}: Props) {
  const inputId = id || props.name || label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className="block space-y-2" htmlFor={inputId}>
      <span className="text-sm font-medium text-muted-strong">{label}</span>
      <select
        id={inputId}
        className={cn(
          "h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/30",
          error && "border-error focus:border-error focus:ring-error/20",
          className,
        )}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <span className="block text-sm text-error">{error}</span> : null}
    </label>
  );
}

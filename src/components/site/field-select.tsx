"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

export function FieldSelect({
  id,
  value,
  onChange,
  options,
  placeholder,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly Option[];
  placeholder?: string;
  invalid?: boolean;
}) {
  return (
    <Select items={options} value={value || null} onValueChange={(v) => onChange((v as string | null) ?? "")}>
      <SelectTrigger
        id={id}
        aria-invalid={invalid}
        className={cn(
          "h-12! w-full rounded-none border-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:border-gold-deep focus-visible:ring-0 aria-invalid:border-destructive aria-invalid:ring-0",
          !value && "text-muted-foreground"
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="rounded-none">
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

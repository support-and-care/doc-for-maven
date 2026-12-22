"use client";

import { Checkbox } from "@/components/ui/checkbox";

type FilterItemProps = {
  id: string;
  label: string;
  count: number;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

// One row of the filter panel: checkbox, label and how many plugins it matches.
export function FilterItem({ id, label, count, checked, onCheckedChange }: FilterItemProps) {
  return (
    <label htmlFor={id} className="flex h-[30px] cursor-pointer items-center gap-2.5 py-1.5">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
        className="size-4 rounded-[5px] border-border-strong bg-card data-checked:border-brand data-checked:bg-brand data-checked:text-on-dark data-checked:shadow-checkbox [&_svg]:size-3 [&_svg]:stroke-[3]"
      />
      <span className="text-[13px] whitespace-nowrap">{label}</span>
      <span className="ml-auto font-mono text-xs font-medium text-muted-foreground">{count}</span>
    </label>
  );
}

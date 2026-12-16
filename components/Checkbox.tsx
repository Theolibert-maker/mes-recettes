import { type InputHTMLAttributes } from "react";

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export default function Checkbox(props: CheckboxProps) {
  const { label, ...inputProps } = props;
  return (
    <label className="flex items-center gap-2 font-semibold">
      <input type="checkbox" className="h-4 w-4" {...inputProps} />
      {label}
    </label>
  );
}
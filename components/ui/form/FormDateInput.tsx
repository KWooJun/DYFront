import { InputHTMLAttributes, forwardRef } from "react";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

const FormDateInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type="date"
        className={`w-full px-2 py-1 bg-white border border-gray-300 rounded disabled:bg-gray-200 ${className}`}
        {...props}
      />
    );
  },
);

FormDateInput.displayName = "FormDateInput";

export default FormDateInput;

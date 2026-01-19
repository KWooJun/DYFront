import { InputHTMLAttributes, forwardRef } from "react";

interface FormNumberInputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  maxDigits?: number;
}

const FormNumberInput = forwardRef<HTMLInputElement, FormNumberInputProps>(
  ({ className = "", value = "", onChange, maxDigits, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;

      // 콤마 제거하고 숫자만 추출
      const numbers = inputValue.replace(/[^\d]/g, "");

      // 앞의 0 제거 (단, 빈 문자열이 아닐 때만)
      let trimmed = numbers.replace(/^0+/, "") || (numbers ? "0" : "");

      // 최대 자릿수 제한
      if (maxDigits) {
        trimmed = trimmed.slice(0, maxDigits);
      }

      // onChange에는 수정된 이벤트 전달
      if (onChange) {
        // 이벤트 객체를 복사하여 value를 숫자로 수정
        const syntheticEvent = {
          ...e,
          target: {
            ...e.target,
            value: trimmed === "" ? "" : Number(trimmed)
          }
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(syntheticEvent);
      }
    };

    // 표시할 때는 콤마 포함
    const displayValue = value ? Number(String(value).replace(/[^\d]/g, "")).toLocaleString() : "";

    return (
      <input
        ref={ref}
        type="text"
        className={`w-full px-2 py-1 bg-white border border-gray-300 rounded disabled:bg-gray-100 ${className}`}
        value={displayValue}
        onChange={handleChange}
        {...props}
      />
    );
  }
);

FormNumberInput.displayName = "FormNumberInput";

export default FormNumberInput;

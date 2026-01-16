import { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  children?: ReactNode;
  labelClassName?: string;
  inputClassName?: string;
}

export function FormField({
  label,
  children,
  labelClassName = "",
  inputClassName = "",
}: FormFieldProps) {
  return (
    <>
      <td className={`w-24 p-2 border-r border-gray-300 bg-blue-100 text-gray-500 font-semibold ${labelClassName}`}>
        {label}
      </td>
      <td className={`w-36 border-r border-gray-300 p-1 ${inputClassName}`}>
        {children}
      </td>
    </>
  );
}

interface FormRowProps {
  fields: Array<{
    label: string;
    children?: ReactNode;
    labelClassName?: string;
    inputClassName?: string;
  }>;
  className?: string;
}

export function FormRow({ fields, className = "" }: FormRowProps) {
  return (
    <tr className={`border-b border-gray-300 ${className}`}>
      {fields.map((field, index) => (
        <FormField
          key={index}
          label={field.label}
          labelClassName={field.labelClassName}
          inputClassName={field.inputClassName}
        >
          {field.children}
        </FormField>
      ))}
    </tr>
  );
}

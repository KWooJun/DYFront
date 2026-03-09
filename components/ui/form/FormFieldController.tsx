import { ReactElement, cloneElement } from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

interface FormFieldControllerProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> {
  name: TName;
  control: Control<TFieldValues>;
  label: string;
  children: ReactElement;
  labelClassName?: string;
  inputClassName?: string;
  disabled?: boolean;
  format?: (value: string) => string;
}

export function FormFieldController<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  control,
  label,
  children,
  labelClassName = "",
  inputClassName = "",
  disabled = false,
  format,
}: FormFieldControllerProps<TFieldValues, TName>) {
  return (
    <>
      <td
        className={`w-24 p-2 border-r border-gray-300 bg-blue-100 text-gray-500 font-semibold ${labelClassName}`}
      >
        {label}
      </td>
      <td className={`w-36 border-r border-gray-300 p-1 ${inputClassName}`}>
        <Controller
          name={name}
          control={control}
          disabled={disabled}
          render={({ field }) => {
            return cloneElement(children, {
              ...field,
              onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
                const value = e.target.value;
                const formattedValue = format ? format(value) : value;
                field.onChange(formattedValue);
                // children에 이미 onChange가 있으면 같이 호출
                if ((children.props as any).onChange) {
                  (children.props as any).onChange(e);
                }
              },
              disabled: disabled || (children.props as any).disabled,
            } as any);
          }}
        />
      </td>
    </>
  );
}

interface FormRowControllerProps<
  TFieldValues extends FieldValues = FieldValues
> {
  fields: Array<{
    name: FieldPath<TFieldValues>;
    label: string;
    children: ReactElement;
    labelClassName?: string;
    inputClassName?: string;
    disabled?: boolean;
    format?: (value: string) => string;
  }>;
  control: Control<TFieldValues>;
  className?: string;
}

export function FormRowController<
  TFieldValues extends FieldValues = FieldValues
>({ fields, control, className = "" }: FormRowControllerProps<TFieldValues>) {
  return (
    <tr className={`border-b border-gray-300 ${className}`}>
      {fields.map((field, index) => (
        <FormFieldController
          key={index}
          name={field.name}
          control={control}
          label={field.label}
          labelClassName={field.labelClassName}
          inputClassName={field.inputClassName}
          disabled={field.disabled}
          format={field.format}
        >
          {field.children}
        </FormFieldController>
      ))}
    </tr>
  );
}

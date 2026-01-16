import { ReactNode, FormHTMLAttributes } from "react";
import MyButton from "../myButton";

interface FormTableProps
  extends Omit<FormHTMLAttributes<HTMLFormElement>, "className"> {
  children: ReactNode;
  className?: string;
  noForm?: boolean;
}

export default function FormTable({
  children,
  className = "",
  noForm = false,
  ...props
}: FormTableProps) {
  const content = (
    <>
      <table
        className={`table-auto w-312 border border-gray-300 text-xs ${className}`}
      >
        <tbody className="p-1 bg-gray-50 text-center">{children}</tbody>
      </table>
      {!noForm && (
        <div className="flex justify-end mt-2">
          <MyButton type="submit">저장</MyButton>
        </div>
      )}
    </>
  );

  return noForm ? content : <form {...props}>{content}</form>;
}

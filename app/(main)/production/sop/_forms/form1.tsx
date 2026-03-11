"use client";

import { Control, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";

interface FormProps {
    control: Control<any>;
}

function IsUsedSelect({ control }: { control: Control<any> }) {
    const { field } = useController({ name: "isUsed", control });
    return (
        <select
            {...field}
            value={field.value ?? ""}
            onChange={(e) => field.onChange(e.target.value === "true")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
            <option value="">선택</option>
            <option value="true">사용</option>
            <option value="false">미사용</option>
        </select>
    );
}

export default function Form1({ control }: FormProps) {
    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    { name: "sopCode", label: "SOP코드", children: <FormInput /> },
                    { name: "sopName", label: "SOP명", children: <FormInput /> },
                    { name: "version", label: "버전", children: <FormInput /> },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    { name: "isUsed", label: "사용여부", children: <IsUsedSelect control={control} /> },
                    { name: "note", label: "비고", children: <FormInput /> },
                ]}
            />
        </FormTable>
    );
}
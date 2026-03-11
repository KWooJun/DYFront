"use client";

import { Control } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";

interface FormProps {
    control: Control<any>;
}

export default function Form1({ control }: FormProps) {
    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    { name: "stockUnit", label: "단위", children: <FormInput /> },
                    { name: "minimumAmount", label: "최소수량", children: <FormInput /> },
                    { name: "note", label: "비고", children: <FormInput /> },
                ]}
            />
        </FormTable>
    );
}
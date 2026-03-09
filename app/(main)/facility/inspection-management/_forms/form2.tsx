"use client";

import { Control, UseFormSetValue, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

function DateInput({ name, control }: { name: string; control: Control<any> }) {
    const { field } = useController({ control, name });

    return (
        <input
            type="date"
            value={field.value || ""}
            onChange={(e) => field.onChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
    );
}

export default function Form1({ control, setValue }: FormProps) {
    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "inspectionAt",
                        label: "점검일",
                        children: <DateInput name="inspectionAt" control={control} />,
                    },
                    {
                        name: "inspectionCategory",
                        label: "점검항목",
                        children: <FormInput />,
                    },
                    {
                        name: "inspectionDetail",
                        label: "점검내용",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "inspectionResult",
                        label: "점검결과",
                        children: <FormInput />,
                    },
                    {
                        name: "specialNote",
                        label: "특이사항",
                        children: <FormInput />,
                    },
                ]}
            />
        </FormTable>
    );
}
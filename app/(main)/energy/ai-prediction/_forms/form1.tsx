"use client";

import { Control, UseFormSetValue, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}


export default function Form1({ control, setValue }: FormProps) {

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "note",
                        label: "비고",
                        children: <FormInput />,
                    },
                ]}
            />
        </FormTable>
    );
}
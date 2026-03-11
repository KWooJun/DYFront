"use client";

import { Control, UseFormSetValue, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

export default function Form1({ control }: FormProps) {

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "itemName",
                        label: "품명",
                        children: <FormInput />,
                        disabled: true
                    },
                    {
                        name: "changeAmount",
                        label: "실재고",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "changeReason",
                        label: "조정사유",
                        children: <FormInput />,
                    },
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
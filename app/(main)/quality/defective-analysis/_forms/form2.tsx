"use client";

import { Control, UseFormSetValue, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

interface Facility {
    machineId: number;
    machineName: string;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const toDateTimeLocal = (value: string) => value?.replace(" ", "T").slice(0, 16) ?? "";
const fromDateTimeLocal = (value: string) => value ? value.replace("T", " ") + ":00" : "";

function DateTimeInput({ name, control }: { name: string; control: Control<any> }) {
    const { field } = useController({ control, name });

    return (
        <input
            type="datetime-local"
            value={toDateTimeLocal(field.value)}
            onChange={(e) => field.onChange(fromDateTimeLocal(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
    );
}

export default function Form1({ control, setValue }: FormProps) {
    const { field: categoryField } = useController({ control, name: "failureCategory" });
    const { field: machineIdField } = useController({ control, name: "machineId" });

    const { data: facilities = [] } = useSWR<Facility[]>("/api/facility", fetcher);

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "workSerialNumber",
                        label: "작업번호",
                        children: <FormInput />,
                        disabled: true,
                    },
                    {
                        name: "productName",
                        label: "품명",
                        children: <FormInput />,
                        disabled: true,
                    },
                    {
                        name: "spec",
                        label: "규격",
                        children: <FormInput />,
                        disabled: true,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "defectType",
                        label: "불량유형",
                        children: <FormInput />,
                    },
                    {
                        name: "defectReason",
                        label: "불량원인",
                        children: <FormInput />,
                    },
                    {
                        name: "analysisNote",
                        label: "비고",
                        children: <FormInput />,
                    },
                ]}
            />
        </FormTable>
    );
}
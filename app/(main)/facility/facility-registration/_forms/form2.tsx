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

function ProcessNameSelect({ control }: { control: Control<any> }) {
    const { field } = useController({ control, name: "processName" });
    return (
        <select
            {...field}
            value={field.value ?? ""}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
            <option value="">선택</option>
            <option value="CNC 가동기">CNC 가동기</option>
            <option value="사출기">사출기</option>
        </select>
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
                        name: "machineName",
                        label: "설비명",
                        children: <FormInput />,
                    },
                    {
                        name: "spec",
                        label: "규격",
                        children: <FormInput />,
                    },
                    {
                        name: "processName",
                        label: "공정명",
                        children: <ProcessNameSelect control={control} />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "purchaseYear",
                        label: "구입년도",
                        children: <FormInput />,
                    },
                    {
                        name: "amount",
                        label: "대수",
                        children: <FormInput />,
                    },
                    {
                        name: "unit",
                        label: "단위",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "installLocation",
                        label: "설치위치",
                        children: <FormInput />,
                    },
                    {
                        name: "asCompany",
                        label: "A/S 업체",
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
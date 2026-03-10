"use client";

import { Control, UseFormSetValue, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import DatePicker from "react-datepicker";
import { ko } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { useEffect } from "react";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

interface MachineType {
    machineId: number;
    machineName: string;
}

function DateTimePicker({ name, control }: { name: string; control: Control<any> }) {
    const { field } = useController({ name, control });

    // "2026-03-10 01:30:00.029000" 또는 ISO 형식 모두 파싱
    const parseValue = (value: string) => {
        if (!value) return null;
        return new Date(value.replace(" ", "T"));
    };

    return (
        <DatePicker
            selected={field.value ? parseValue(field.value) : null}
            onChange={(date) => {
                field.onChange(date ? date.toISOString() : "");
            }}
            showTimeSelect
            timeFormat="HH:mm"
            timeIntervals={10}
            dateFormat="yyyy-MM-dd HH:mm"
            locale={ko}
            placeholderText="날짜 선택"
            popperPlacement="bottom-start"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
    );
}

function MachineSelect({ control }: { control: Control<any> }) {
    const { field } = useController({ name: "machineId", control });
    const { data: machines } = useSWR<MachineType[]>(
        "/api/facility/inspection-management",
        fetcher.get
    );

    useEffect(() => {
        if (machines && field.value) {
            field.onChange(Number(field.value));
        }
    }, [machines]);

    return (
        <select
            {...field}
            value={field.value ?? ""}
            onChange={(e) => field.onChange(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
            <option value="">선택</option>
            {machines?.map((m) => (
                <option key={m.machineId} value={m.machineId}>
                    {m.machineName}
                </option>
            ))}
        </select>
    );
}

export default function Form2({ control, setValue }: FormProps) {
    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "machineId",
                        label: "설비명",
                        children: <MachineSelect control={control} />,
                    }
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "failureDetail",
                        label: "비가동사유",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "failureStart",
                        label: "시작일시",
                        children: <DateTimePicker name="failureStart" control={control} />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "failureEnd",
                        label: "종료일시",
                        children: <DateTimePicker name="failureEnd" control={control} />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "failureSolution",
                        label: "조치사항",
                        children: <FormInput />,
                    },
                ]}
            />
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
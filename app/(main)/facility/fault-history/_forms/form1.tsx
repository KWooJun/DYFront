"use client";

import { Control, UseFormSetValue, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";
import DatePicker from "react-datepicker";
import { ko } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";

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
        <div className="w-full">
            <DatePicker
                selected={field.value ? new Date(field.value) : null}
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
                wrapperClassName="w-full"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
        </div>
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
                        name: "failureCategory",
                        label: "구분",
                        children: (
                            <select
                                value={categoryField.value || ""}
                                onChange={(e) => categoryField.onChange(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="비가동">비가동</option>
                                <option value="이상상태">이상상태</option>
                            </select>
                        ),
                    },
                    {
                        name: "machineId",
                        label: "설비명",
                        children: (
                            <select
                                value={machineIdField.value || ""}
                                onChange={(e) => {
                                    const id = Number(e.target.value);
                                    const name = facilities.find((f) => f.machineId === id)?.machineName ?? "";
                                    machineIdField.onChange(id);
                                    setValue("machineName", name);
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">선택</option>
                                {facilities.map((f) => (
                                    <option key={f.machineId} value={f.machineId}>
                                        {f.machineName}
                                    </option>
                                ))}
                            </select>
                        ),
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "failureDetail",
                        label: "고장내용",
                        children: <FormInput />,
                    },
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
                        name: "failureStart",
                        label: "시작일시",
                        children: <DateTimeInput name="failureStart" control={control} />,
                    },
                    {
                        name: "failureEnd",
                        label: "종료일시",
                        children: <DateTimeInput name="failureEnd" control={control} />,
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
"use client";

import { Control, UseFormSetValue, useController } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

interface QualityItem {
    id: number;
    productName: string | null;
    spec: string | null;
    workSerialNumber: string;
    width: number;
    depth: number;
    height: number;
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

function ReadOnlyInput({ name, control }: { name: string; control: Control<any> }) {
    const { field } = useController({ control, name });
    return (
        <input
            value={field.value || ""}
            readOnly
            className="w-full px-2 py-1 bg-gray-100 border border-gray-300 rounded text-gray-500"
        />
    );
}

function PassFailSelect({ name, control }: { name: string; control: Control<any> }) {
    const { field } = useController({ control, name });
    return (
        <select
            value={field.value || ""}
            onChange={(e) => field.onChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
            <option value="선택">선택</option>
            <option value="합격">합격</option>
            <option value="불합격">불합격</option>
        </select>
    );
}

export default function Form1({ control, setValue }: FormProps) {
    const { field: workSerialField } = useController({ control, name: "workSerialNumber" });
    const { data: qualityList = [] } = useSWR<QualityItem[]>("/api/quality", fetcher.get);

    const handleWorkSerialChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selected = qualityList.find((item) => item.workSerialNumber === e.target.value);
        console.log("selected:", selected); // 이거 찍어보기
        console.log("qualityList:", qualityList); // 이것도
        workSerialField.onChange(e.target.value);
        if (selected) {
            setValue("productName", selected.productName || "", { shouldDirty: true, shouldTouch: true, shouldValidate: true });
            setValue("spec", selected.spec || "", { shouldDirty: true, shouldTouch: true, shouldValidate: true });
            setValue("width", selected.width || 0, { shouldDirty: true });
            setValue("depth", selected.depth || 0, { shouldDirty: true });
            setValue("height", selected.height || 0, { shouldDirty: true });
        }
    };

    return (
        <FormTable noForm>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "analysisDate",
                        label: "분석일자",
                        children: <DateInput name="analysisDate" control={control} />,
                    },
                    {
                        name: "workSerialNumber",
                        label: "작업번호",
                        children: (
                            <select
                                value={workSerialField.value || ""}
                                onChange={handleWorkSerialChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">선택</option>
                                {qualityList.map((item) => (
                                    <option key={item.id} value={item.workSerialNumber}>
                                        {item.workSerialNumber}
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
                        name: "productName",
                        label: "품명",
                        children: <ReadOnlyInput name="productName" control={control} />,
                    },
                    {
                        name: "spec",
                        label: "규격",
                        children: <ReadOnlyInput name="spec" control={control} />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "inspectionTemperature",
                        label: "온도",
                        children: <FormInput />,
                    },
                    {
                        name: "inspectionPressure",
                        label: "압력",
                        children: <FormInput />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "inspectionWeight",
                        label: "무게",
                        children: <FormInput />,
                    },
                    {
                        name: "inspectionVisual",
                        label: "육안검사",
                        children: <PassFailSelect name="inspectionVisual" control={control} />,
                    },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "analysisResults",
                        label: "분석결과",
                        children: <PassFailSelect name="analysisResults" control={control} />,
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